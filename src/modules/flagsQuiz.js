import { createQuestionSet } from '../core/questionFactory.js';

/** Adres serwisu z obrazkami flag; obrazki są nazwane kodem ISO kraju. */
const FLAG_IMAGE_BASE_URL = 'https://flagcdn.com/w320';

/**
 * Zwraca adres obrazka flagi dla podanego kodu kraju (np. 'pl' -> .../pl.png).
 * @param {string} countryCode kod ISO 3166-1 alfa-2
 * @returns {string}
 */
export function getFlagImageUrl(countryCode) {
  return `${FLAG_IMAGE_BASE_URL}/${countryCode.toLowerCase()}.png`;
}

/**
 * Moduł quizu: gracz widzi flagę i wybiera kraj, do którego ona należy.
 */
export const flagsQuiz = {
  id: 'flags',
  title: 'Flagi',
  description: 'Rozpoznaj kraj po jego fladze.',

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
      getPrompt: (country) => ({
        text: 'Do którego kraju należy ta flaga?',
        imageUrl: getFlagImageUrl(country.code),
      }),
      getAnswer: (country) => country.name,
    });
  },
};
