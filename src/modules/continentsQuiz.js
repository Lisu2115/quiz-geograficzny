import { createQuestionSet } from '../core/questionFactory.js';

/**
 * Moduł quizu: "Na jakim kontynencie leży dany kraj?".
 *
 * Każdy moduł quizu ma ten sam kształt (id, title, description, buildQuestions),
 * więc dodanie nowego quizu to dopisanie jednego pliku i wpisu w modules/index.js.
 */
export const continentsQuiz = {
  id: 'continents',
  title: 'Kontynenty',
  description: 'Na jakim kontynencie leży dany kraj?',

  /**
   * @param {Object[]} countries
   * @param {number} questionCount
   * @param {() => number} [random]
   */
  buildQuestions(countries, questionCount, random) {
    return createQuestionSet({
      items: countries,
      questionCount,
      random,
      getPrompt: (country) => ({ text: `Na jakim kontynencie leży ${country.name}?` }),
      getAnswer: (country) => country.continent,
    });
  },
};
