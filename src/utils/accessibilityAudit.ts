import type { ReadabilityMetrics } from '../types';

export interface AuditCheckResult {
  id: string;
  rule: string;
  wcagCriterion: string;
  passed: boolean;
  severity: 'info' | 'warning' | 'critical';
  details: string;
  remediationTip: string;
}

export function auditMicrocopy(text: string, metrics: ReadabilityMetrics): AuditCheckResult[] {
  const results: AuditCheckResult[] = [];

  const isGradeAcceptable = metrics.gradeLevel <= 8;
  results.push({
    id: 'wcag-reading-level',
    rule: 'Plain Language Grade Level',
    wcagCriterion: 'WCAG 3.1.5 (Level AAA) & Cognitive Best Practice',
    passed: isGradeAcceptable,
    severity: isGradeAcceptable ? 'info' : metrics.gradeLevel > 12 ? 'critical' : 'warning',
    details: `Current reading grade level is ${metrics.gradeLevel} (Target is Grade 8 or lower for general accessibility).`,
    remediationTip: 'Use shorter sentences and replace 3+ syllable vocabulary with common equivalents.',
  });

  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  const avgSentenceLength = metrics.wordCount / Math.max(1, sentences.length);
  const isSentenceLengthOk = avgSentenceLength <= 20;
  results.push({
    id: 'sentence-length',
    rule: 'Concise Sentence Structure',
    wcagCriterion: 'Cognitive Accessibility (WCAG 3.1.5)',
    passed: isSentenceLengthOk,
    severity: isSentenceLengthOk ? 'info' : 'warning',
    details: `Average sentence length is ${Math.round(avgSentenceLength)} words (Recommended: ≤ 15-20 words).`,
    remediationTip: 'Break long compound sentences into two distinct, clear sentences.',
  });

  const hasComplexWords = metrics.complexWords.length > 0;
  results.push({
    id: 'jargon-check',
    rule: 'Avoid Syllable Heavy Jargon',
    wcagCriterion: 'WCAG 3.1.3 Unusual Words (Level AAA)',
    passed: !hasComplexWords,
    severity: hasComplexWords ? 'warning' : 'info',
    details: hasComplexWords
      ? `Flagged ${metrics.complexWords.length} complex word(s): ${metrics.complexWords.slice(0, 4).join(', ')}${metrics.complexWords.length > 4 ? '...' : ''}.`
      : 'No overly complex jargon words detected.',
    remediationTip: 'Replace technical terms with plain human words (e.g. replace "authentication" with "sign in").',
  });

  const passivePattern = /\b(cannot|is not permitted|was not able|was processed|was submitted)\b/i;
  const hasPassive = passivePattern.test(text);
  results.push({
    id: 'active-voice',
    rule: 'Direct Active Voice & Clear Action',
    wcagCriterion: 'WCAG 3.3.2 Labels or Instructions (Level A)',
    passed: !hasPassive,
    severity: hasPassive ? 'warning' : 'info',
    details: hasPassive
      ? 'Text contains passive structures or negative phrasing.'
      : 'Text uses direct, active tone.',
    remediationTip: 'State who is doing what directly and tell the user clearly what action to take next.',
  });

  return results;
}
