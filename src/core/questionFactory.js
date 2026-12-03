import { pickRandom, shuffle } from './random.js';

export const DEFAULT_OPTION_COUNT = 4;

/**
 * @typedef {Object} QuestionPrompt
 * @property {string} text      treść pytania
 * @property {string} [imageUrl] opcjonalny obrazek (np. flaga)
 *
 * @typedef {Object} Question
 * @property {QuestionPrompt} prompt
 * @property {string[]} options       wszystkie odpowiedzi do wyboru (w losowej kolejności)
 * @property {string} correctAnswer
 */

/**
 * Tworzy jedno pytanie zamknięte. Funkcja jest ogólna: o tym, o co pytamy,
 * decydują `getPrompt` i `getAnswer` przekazane przez moduł quizu.
 *
 * @param {Object} params
 * @param {Object} params.correctItem   element, którego dotyczy pytanie (np. kraj)
 * @param {Object[]} params.allItems    wszystkie elementy, z których losujemy błędne odpowiedzi
 * @param {(item: Object) => QuestionPrompt} params.getPrompt
 * @param {(item: Object) => string} params.getAnswer
 * @param {number} [params.optionCount]
 * @param {() => number} [params.random]
 * @returns {Question}
 */
export function createQuestion({
  correctItem,
  allItems,
  getPrompt,
  getAnswer,
  optionCount = DEFAULT_OPTION_COUNT,
  random = Math.random,
}) {
  const correctAnswer = getAnswer(correctItem);

  // Set usuwa duplikaty: np. wiele krajów leży w Europie,
  // a "Europa" nie może pojawić się w odpowiedziach dwa razy.
  const uniqueAnswers = new Set(allItems.map(getAnswer));
  uniqueAnswers.delete(correctAnswer);
  const wrongAnswerPool = [...uniqueAnswers];

  const wrongAnswerCount = optionCount - 1;
  if (wrongAnswerPool.length < wrongAnswerCount) {
    throw new Error(
      `Za mało różnych odpowiedzi: potrzeba ${wrongAnswerCount} błędnych, dostępne ${wrongAnswerPool.length}`,
    );
  }

  const wrongAnswers = pickRandom(wrongAnswerPool, wrongAnswerCount, random);
  return {
    prompt: getPrompt(correctItem),
    options: shuffle([correctAnswer, ...wrongAnswers], random),
    correctAnswer,
  };
}

/**
 * Tworzy zestaw pytań o `questionCount` różnych, losowo wybranych elementów.
 * @param {Object} params  te same pola co w createQuestion (bez correctItem) oraz:
 * @param {Object[]} params.items
 * @param {number} params.questionCount
 * @returns {Question[]}
 */
export function createQuestionSet({ items, questionCount, random = Math.random, ...questionOptions }) {
  return pickRandom(items, questionCount, random).map((item) =>
    createQuestion({ correctItem: item, allItems: items, random, ...questionOptions }),
  );
}
