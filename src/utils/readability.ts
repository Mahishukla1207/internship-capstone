import type { ReadabilityMetrics } from '../types';

export function countSyllablesInWord(word: string): number {
  const clean = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!clean) return 0;
  if (clean.length <= 3) return 1;

  let wordToMatch = clean;
  if (wordToMatch.endsWith('e') && !wordToMatch.endsWith('le') && !wordToMatch.endsWith('ee')) {
    wordToMatch = wordToMatch.slice(0, -1);
  }

  const matches = wordToMatch.match(/[aeiouy]{1,2}/g);
  return matches ? Math.max(1, matches.length) : 1;
}

export function calculateReadability(text: string): ReadabilityMetrics {
  const trimmedText = text.trim();
  if (!trimmedText) {
    return {
      fleschReadingEase: 100,
      gradeLevel: 0,
      wordCount: 0,
      sentenceCount: 0,
      syllableCount: 0,
      readingTimeSeconds: 0,
      complexWords: [],
    };
  }

  const sentences = trimmedText.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  const sentenceCount = Math.max(1, sentences.length);

  const words = trimmedText.split(/\s+/).filter((w) => w.replace(/[^a-zA-Z0-9]/g, '').length > 0);
  const wordCount = Math.max(1, words.length);

  let syllableCount = 0;
  const complexWordsSet = new Set<string>();

  words.forEach((word) => {
    const cleanWord = word.replace(/[^a-zA-Z]/g, '');
    const syllables = countSyllablesInWord(cleanWord);
    syllableCount += syllables;
    if (syllables >= 3 && cleanWord.length > 5) {
      complexWordsSet.add(cleanWord.toLowerCase());
    }
  });

  const wordsPerSentence = wordCount / sentenceCount;
  const syllablesPerWord = syllableCount / wordCount;

  let fleschReadingEase = 206.835 - 1.015 * wordsPerSentence - 84.6 * syllablesPerWord;
  fleschReadingEase = Math.min(100, Math.max(0, Math.round(fleschReadingEase * 10) / 10));

  let gradeLevel = 0.39 * wordsPerSentence + 11.8 * syllablesPerWord - 15.59;
  gradeLevel = Math.max(0, Math.round(gradeLevel * 10) / 10);

  const readingTimeSeconds = Math.max(1, Math.ceil((wordCount / 200) * 60));

  return {
    fleschReadingEase,
    gradeLevel,
    wordCount,
    sentenceCount,
    syllableCount,
    readingTimeSeconds,
    complexWords: Array.from(complexWordsSet),
  };
}
