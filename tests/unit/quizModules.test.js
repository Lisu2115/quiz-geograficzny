import { describe, expect, it } from 'vitest';
import { countries } from '../../src/data/countries.js';
import { quizModules } from '../../src/modules/index.js';

// Sprawdza, czy każdy zarejestrowany moduł spełnia wspólny "kontrakt",
// z którego korzysta app.js. Nowy moduł zostanie przetestowany automatycznie.
describe('rejestr modułów quizów', () => {
  it('identyfikatory modułów są unikalne', () => {
    const ids = quizModules.map((module) => module.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(quizModules.map((module) => [module.id, module]))(
    'moduł "%s" ma wymagane pola',
    (_id, module) => {
      expect(module.title).toEqual(expect.any(String));
      expect(module.description).toEqual(expect.any(String));
      expect(module.buildQuestions).toEqual(expect.any(Function));
    },
  );

  it.each(quizModules.map((module) => [module.id, module]))(
    'moduł "%s" buduje 10 pytań z prawdziwych danych',
    (_id, module) => {
      const questions = module.buildQuestions(countries, 10);

      expect(questions).toHaveLength(10);
      questions.forEach((question) => expect(question.options).toContain(question.correctAnswer));
    },
  );
});
