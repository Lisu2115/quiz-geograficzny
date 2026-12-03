import { quizModules } from '../../src/modules/index.js';
import { createApp } from '../../src/ui/app.js';
import { createSequenceRandom, sampleCountries } from '../helpers.js';

export const TEST_QUESTION_COUNT = 3;

/**
 * Tworzy prawdziwą aplikację (prawdziwe moduły, logika i widoki) podpiętą
 * pod nowy element w dokumencie jsdom. Dane i generator losowy są stałe,
 * więc każdy test widzi ten sam przebieg quizu.
 * @returns {{ root: HTMLElement, app: Object }}
 */
export function setUpApp() {
  document.body.replaceChildren();
  const root = document.createElement('main');
  document.body.append(root);

  const app = createApp(root, {
    modules: quizModules,
    countries: sampleCountries,
    questionCount: TEST_QUESTION_COUNT,
    random: createSequenceRandom(),
  });
  app.showMenu();

  return { root, app };
}

/**
 * Szuka przycisku po widocznym tekście. Najpierw szuka dokładnego dopasowania,
 * a potem fragmentu tekstu (karta modułu zawiera tytuł i opis).
 */
export function findButton(root, text) {
  const buttons = [...root.querySelectorAll('button')];
  const button =
    buttons.find((element) => element.textContent === text) ??
    buttons.find((element) => element.textContent.includes(text));
  if (!button) {
    throw new Error(`Nie znaleziono przycisku z tekstem "${text}"`);
  }
  return button;
}

export function clickButton(root, text) {
  findButton(root, text).click();
}

export function getOptionButtons(root) {
  return [...root.querySelectorAll('.option-button')];
}

/**
 * Ustala poprawną odpowiedź na pytanie z quizu o kontynentach
 * na podstawie treści pytania: "Na jakim kontynencie leży <kraj>?".
 * Dzięki temu test może grać jak gracz, który zna odpowiedzi.
 */
export function findCorrectContinent(root) {
  const questionText = root.querySelector('.question-text').textContent;
  const country = sampleCountries.find((item) => questionText.includes(item.name));
  return country.continent;
}

/** Klika dowolną błędną odpowiedź na aktualne pytanie quizu o kontynentach. */
export function clickWrongContinent(root) {
  const correctAnswer = findCorrectContinent(root);
  getOptionButtons(root)
    .find((button) => button.textContent !== correctAnswer)
    .click();
}

/** Odpowiada poprawnie na wszystkie pytania quizu o kontynentach. */
export function answerAllContinentsCorrectly(root) {
  for (let i = 0; i < TEST_QUESTION_COUNT; i++) {
    clickButton(root, findCorrectContinent(root));
    clickButton(root, 'Dalej');
  }
}

/** Odpowiada błędnie na wszystkie pytania quizu o kontynentach. */
export function answerAllContinentsWrong(root) {
  for (let i = 0; i < TEST_QUESTION_COUNT; i++) {
    clickWrongContinent(root);
    clickButton(root, 'Dalej');
  }
}
