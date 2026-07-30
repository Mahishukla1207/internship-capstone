import { describe, it, expect } from 'vitest';
import { analyzeMicrocopy } from '../services/aiService';
import { generateMockAIResponse } from '../services/mockAiEngine';

describe('AI Service & Resilience Fallback Engine', () => {
  it('should generate structured response from Mock AI Engine', () => {
    const text = 'Execute submission of documentation for asynchronous backend processing.';
    const response = generateMockAIResponse(text, 'general');

    expect(response).toHaveProperty('originalAnalysis');
    expect(response).toHaveProperty('suggestions');
    expect(response.suggestions.length).toBe(3);
    expect(response.wcagScore).toBeGreaterThan(0);
    expect(response.suggestions[0]).toHaveProperty('rewrittenText');
  });

  it('should fall back gracefully to Mock AI Engine when provider is set to mock', async () => {
    const text = 'Please verify your credentials before proceeding.';
    const res = await analyzeMicrocopy(text, 'dyslexic', { provider: 'mock', key: '' });

    expect(res.suggestions.length).toBe(3);
    expect(res.originalAnalysis.wordCount).toBeGreaterThan(0);
  });

  it('should recover gracefully when live API call fails due to invalid key', async () => {
    const text = 'System constraint violation.';
    // Invalid key triggers catch block and activates resilient mock engine
    const res = await analyzeMicrocopy(text, 'general', { provider: 'gemini', key: 'invalid_key_123' });

    expect(res).toBeDefined();
    expect(res.suggestions.length).toBe(3);
  });
});
