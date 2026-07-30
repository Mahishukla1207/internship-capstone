import type { AnalysisResponse, AudiencePreset } from '../types';
import { calculateReadability } from '../utils/readability';
import { auditMicrocopy } from '../utils/accessibilityAudit';

export function generateMockAIResponse(text: string, audience: AudiencePreset): AnalysisResponse {
  const originalMetrics = calculateReadability(text);
  const audit = auditMicrocopy(text, originalMetrics);

  const cleanText = text.trim();

  let plainText = cleanText;
  let empatheticText = cleanText;
  let accessibleText = cleanText;

  plainText = plainText
    .replace(/authentication failed/gi, 'Sign in failed')
    .replace(/utilize/gi, 'use')
    .replace(/in order to/gi, 'to')
    .replace(/please ensure that/gi, 'Make sure')
    .replace(/it is recommended to/gi, 'We suggest you')
    .replace(/an error occurred while trying to/gi, 'We could not')
    .replace(/were unable to process your request/gi, 'could not finish this task')
    .replace(/verify your credentials/gi, 'check your email and password')
    .replace(/unauthorized access/gi, 'Please sign in first');

  if (plainText === cleanText) {
    if (cleanText.length > 80) {
      const parts = cleanText.split(/[,.;]/);
      plainText = parts[0] + '. ' + (parts[1] || '').trim();
    } else {
      plainText = `Clear step: ${cleanText.replace(/^(the|a|an)\s+/i, '')}`;
    }
  }

  empatheticText = `Notice: ${plainText}. Try again or contact support if you need help.`;
  accessibleText = `${plainText.replace(/[!]/g, '.')}`;

  const issues = audit
    .filter((a) => !a.passed)
    .map((a) => a.details);

  if (issues.length === 0) {
    issues.push('Reading level can be further simplified for quick mobile scanning.');
  }

  const gradeLevelAfter1 = Math.max(4, Math.round((originalMetrics.gradeLevel * 0.6) * 10) / 10);
  const gradeLevelAfter2 = Math.max(5, Math.round((originalMetrics.gradeLevel * 0.7) * 10) / 10);

  return {
    originalAnalysis: originalMetrics,
    suggestions: [
      {
        id: 'mock-sug-1',
        title: 'Plain English (Grade 5 Target)',
        targetAudience: audience === 'dyslexic' ? 'Dyslexic & Cognitive Accessible' : 'General Public & Mobile Users',
        rewrittenText: plainText,
        rationale: 'Replaced passive voice and complex multi-syllable terms with direct, action-oriented verbs.',
        wcagGuidelines: ['WCAG 3.1.5 Reading Level (AAA)', 'WCAG 3.3.2 Labels or Instructions (A)'],
        readabilityImpact: {
          gradeLevelBefore: originalMetrics.gradeLevel,
          gradeLevelAfter: gradeLevelAfter1,
          easeScoreAfter: Math.min(96, originalMetrics.fleschReadingEase + 22),
        },
      },
      {
        id: 'mock-sug-2',
        title: 'Empathetic & Error-Safe',
        targetAudience: 'Users in Error States or High Stress Flow',
        rewrittenText: empatheticText,
        rationale: 'Reduces anxiety by validating user state and offering clear, non-blaming recovery instructions.',
        wcagGuidelines: ['WCAG 3.3.1 Error Identification (A)', 'WCAG 3.3.3 Error Suggestion (AA)'],
        readabilityImpact: {
          gradeLevelBefore: originalMetrics.gradeLevel,
          gradeLevelAfter: gradeLevelAfter2,
          easeScoreAfter: Math.min(90, originalMetrics.fleschReadingEase + 16),
        },
      },
      {
        id: 'mock-sug-3',
        title: 'Screen Reader & Dyslexia Friendly',
        targetAudience: 'Screen Reader & Assistive Tech Users',
        rewrittenText: accessibleText,
        rationale: 'Eliminates decorative formatting, ambiguous pronouns, and punctuation clutter for smooth text-to-speech output.',
        wcagGuidelines: ['WCAG 1.3.1 Info and Relationships (A)', 'WCAG 4.1.2 Name, Role, Value (A)'],
        readabilityImpact: {
          gradeLevelBefore: originalMetrics.gradeLevel,
          gradeLevelAfter: Math.max(4, gradeLevelAfter1 - 0.5),
          easeScoreAfter: Math.min(98, originalMetrics.fleschReadingEase + 25),
        },
      },
    ],
    wcagScore: issues.length > 1 ? 75 : 92,
    cognitiveEffortRating: originalMetrics.gradeLevel > 10 ? 'High' : originalMetrics.gradeLevel > 7 ? 'Moderate' : 'Low',
    keyIssuesFound: issues,
  };
}
