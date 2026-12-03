import { describe, expect, it } from 'vitest';
import { createQuestion, createQuestionSet } from '../../src/core/questionFactory.js';
import { createSequenceRandom, sampleCountries } from '../helpers.js';

const askAboutCapital = {
  getPrompt: (country) => ({ text: `Stolica: ${country.name}` }),
  getAnswer: (country) => country.capital,
};

describe('createQuestion', () => {
  it('tworzy pytanie z poprawną odpowiedzią wśród opcji', () => {
    const poland = sampleCountries[0];

    const question = createQuestion({ correctItem: poland, allItems: sampleCountries, ...askAboutCapital });

    expect(question.prompt.text).toBe('Stolica: Polska');
    expect(question.correctAnswer).toBe('Warszawa');
    expect(question.options).toContain('Warszawa');
    expect(question.options).toHaveLength(4);
  });

  it('nie powtarza odpowiedzi, nawet gdy kilka elementów ma tę samą wartość', () => {
    const askAboutContinent = { getPrompt: () => ({ text: '?' }), getAnswer: (c) => c.continent };

    // Polska i Niemcy leżą w Europie, więc "Europa" nie może wystąpić dwa razy
    const question = createQuestion({
      correctItem: sampleCountries[2],
      allItems: sampleCountries,
      optionCount: 5,
      ...askAboutContinent,
    });

    expect(new Set(question.options).size).toBe(question.options.length);
  });

  it('rzuca błąd, gdy jest za mało różnych odpowiedzi', () => {
    const twoCountries = sampleCountries.slice(0, 2);

    expect(() =>
      createQuestion({ correctItem: twoCountries[0], allItems: twoCountries, ...askAboutCapital }),
    ).toThrow('Za mało różnych odpowiedzi');
  });
});

describe('createQuestionSet', () => {
  it('tworzy żądaną liczbę pytań o różne elementy', () => {
    const questions = createQuestionSet({
      items: sampleCountries,
      questionCount: 5,
      random: createSequenceRandom(),
      ...askAboutCapital,
    });

    const correctAnswers = questions.map((question) => question.correctAnswer);
    expect(questions).toHaveLength(5);
    expect(new Set(correctAnswers).size).toBe(5);
  });
});
