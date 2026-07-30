import { describe, it, expect } from 'vitest';
import { calculateReadability, countSyllablesInWord } from '../utils/readability';

describe('Readability & Syllable Math Utility', () => {
  it('should count syllables accurately for common words', () => {
    expect(countSyllablesInWord('cat')).toBe(1);
    expect(countSyllablesInWord('simple')).toBe(2);
    expect(countSyllablesInWord('authentication')).toBe(5);
    expect(countSyllablesInWord('accessibility')).toBe(6);
  });

  it('should handle empty input text gracefully', () => {
    const res = calculateReadability('');
    expect(res.wordCount).toBe(0);
    expect(res.gradeLevel).toBe(0);
    expect(res.fleschReadingEase).toBe(100);
  });

  it('should calculate Flesch reading grade level correctly for complex text', () => {
    const text = 'Authentication attempt failed due to an unforeseen validation constraint mismatch.';
    const res = calculateReadability(text);

    expect(res.wordCount).toBe(10);
    expect(res.sentenceCount).toBe(1);
    expect(res.gradeLevel).toBeGreaterThan(10); // Complex text should have grade level > 10
    expect(res.complexWords.length).toBeGreaterThan(0);
  });

  it('should calculate simple text with lower grade level', () => {
    const text = 'Sign in failed. Check your password.';
    const res = calculateReadability(text);

    expect(res.gradeLevel).toBeLessThan(7);
    expect(res.fleschReadingEase).toBeGreaterThan(70);
  });
});
