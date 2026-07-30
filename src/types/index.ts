export type Theme = 'dark' | 'light';

export type AudiencePreset = 'general' | 'dyslexic' | 'non-native' | 'executive' | 'technical';

export type UIComponentType = 'toast' | 'modal' | 'button' | 'tooltip' | 'form';

export interface ReadabilityMetrics {
  fleschReadingEase: number;
  gradeLevel: number;
  wordCount: number;
  sentenceCount: number;
  syllableCount: number;
  readingTimeSeconds: number;
  complexWords: string[];
}

export interface AISuggestion {
  id: string;
  title: string;
  targetAudience: string;
  rewrittenText: string;
  rationale: string;
  wcagGuidelines: string[];
  readabilityImpact: {
    gradeLevelBefore: number;
    gradeLevelAfter: number;
    easeScoreAfter: number;
  };
}

export interface AnalysisResponse {
  originalAnalysis: ReadabilityMetrics;
  suggestions: AISuggestion[];
  wcagScore: number;
  cognitiveEffortRating: 'Low' | 'Moderate' | 'High' | 'Very High';
  keyIssuesFound: string[];
}

export interface HistoryItem {
  id: string;
  timestamp: string;
  originalText: string;
  audience: AudiencePreset;
  response: AnalysisResponse;
}

export interface ApiKeyConfig {
  provider: 'mock' | 'gemini' | 'claude' | 'openai';
  key: string;
}
