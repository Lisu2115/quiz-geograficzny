import { describe, expect, it } from 'vitest';
import { flagsQuiz, getFlagImageUrl } from '../../src/modules/flagsQuiz.js';
import { createSequenceRandom, sampleCountries } from '../helpers.js';

describe('getFlagImageUrl', () => {
  it('buduje adres obrazka na podstawie kodu kraju', () => {
    expect(getFlagImageUrl('pl')).toBe('https://flagcdn.com/w320/pl.png');
  });

  it('zamienia kod kraju na małe litery', () => {
    expect(getFlagImageUrl('DE')).toBe('https://flagcdn.com/w320/de.png');
  });
});

describe('flagsQuiz.buildQuestions', () => {
  const questions = flagsQuiz.buildQuestions(sampleCountries, 4, createSequenceRandom());

  it('tworzy żądaną liczbę pytań', () => {
    expect(questions).toHaveLength(4);
  });

  it('każde pytanie pokazuje flagę kraju, który jest poprawną odpowiedzią', () => {
    for (const question of questions) {
      const country = sampleCountries.find((item) => item.name === question.correctAnswer);

      expect(question.prompt.imageUrl).toBe(getFlagImageUrl(country.code));
    }
  });

  it('odpowiedziami są nazwy krajów', () => {
    const countryNames = sampleCountries.map((country) => country.name);

    for (const question of questions) {
      question.options.forEach((option) => expect(countryNames).toContain(option));
    }
  });
});
