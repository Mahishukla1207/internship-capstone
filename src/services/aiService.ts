import type { AnalysisResponse, ApiKeyConfig, AudiencePreset } from '../types';
import { generateMockAIResponse } from './mockAiEngine';
import { SYSTEM_PROMPT, buildUserPrompt } from './prompts';
import { parseAIResponse } from '../utils/parser';

export async function analyzeMicrocopy(
  text: string,
  audience: AudiencePreset,
  config: ApiKeyConfig
): Promise<AnalysisResponse> {
  const trimmedText = text.trim();
  if (!trimmedText) {
    throw new Error('Please enter UI microcopy text before requesting AI analysis.');
  }

  if (config.provider === 'mock' || !config.key) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return generateMockAIResponse(trimmedText, audience);
  }

  try {
    if (config.provider === 'gemini') {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${config.key}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [{ text: `${SYSTEM_PROMPT}\n\n${buildUserPrompt(trimmedText, audience)}` }],
            },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error(`Gemini API Error (HTTP ${response.status}): ${response.statusText}`);
      }

      const data = await response.json();
      const rawOutput = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawOutput) {
        throw new Error('Received empty content response from Gemini API.');
      }

      return parseAIResponse(rawOutput, trimmedText);
    } else if (config.provider === 'openai') {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${config.key}`,
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            { role: 'user', content: buildUserPrompt(trimmedText, audience) },
          ],
          temperature: 0.3,
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenAI API Error (HTTP ${response.status}): ${response.statusText}`);
      }

      const data = await response.json();
      const rawOutput = data.choices?.[0]?.message?.content;
      return parseAIResponse(rawOutput || '', trimmedText);
    }
  } catch (err) {
    console.warn('ClarifyAI Remote API Warning: Falling back to resilient mock engine due to error:', err);
    return generateMockAIResponse(trimmedText, audience);
  }

  return generateMockAIResponse(trimmedText, audience);
}
