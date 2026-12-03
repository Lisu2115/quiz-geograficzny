import { beforeEach, describe, expect, it } from 'vitest';
import { getFlagImageUrl } from '../../src/modules/flagsQuiz.js';
import { sampleCountries } from '../helpers.js';
import {
  TEST_QUESTION_COUNT,
  answerAllContinentsCorrectly,
  answerAllContinentsWrong,
  clickButton,
  findButton,
  findCorrectContinent,
  getOptionButtons,
  setUpApp,
} from './appTestUtils.js';

// Testy integracyjne: sprawdzają współpracę wszystkich warstw naraz
// (moduł quizu -> generator pytań -> QuizSession -> widoki -> DOM),
// klikając w aplikację tak, jak robiłby to gracz.
describe('przebieg quizu', () => {
  let root;

  beforeEach(() => {
    ({ root } = setUpApp());
  });

  it('menu pokazuje wszystkie dostępne quizy', () => {
    const moduleCards = root.querySelectorAll('.module-card');

    expect(root.querySelector('h1').textContent).toBe('Quiz geograficzny');
    expect(moduleCards).toHaveLength(2);
    expect(findButton(root, 'Kontynenty')).toBeDefined();
    expect(findButton(root, 'Flagi')).toBeDefined();
  });

  it('po wybraniu quizu wyświetla pierwsze pytanie z 4 odpowiedziami', () => {
    clickButton(root, 'Kontynenty');

    expect(root.querySelector('.progress').textContent).toBe(`Pytanie 1 / ${TEST_QUESTION_COUNT}`);
    expect(root.querySelector('.question-text').textContent).toMatch(/^Na jakim kontynencie leży/);
    expect(getOptionButtons(root)).toHaveLength(4);
    expect(findButton(root, 'Dalej').hidden).toBe(true);
  });

  it('poprawna odpowiedź jest podświetlona na zielono, a przyciski blokowane', () => {
    clickButton(root, 'Kontynenty');
    const correctAnswer = findCorrectContinent(root);

    clickButton(root, correctAnswer);

    expect(findButton(root, correctAnswer).classList.contains('correct')).toBe(true);
    expect(getOptionButtons(root).every((button) => button.disabled)).toBe(true);
    expect(root.querySelector('.feedback').textContent).toBe('Dobrze!');
    expect(findButton(root, 'Dalej').hidden).toBe(false);
  });

  it('błędna odpowiedź jest podświetlona na czerwono i pokazuje poprawną', () => {
    clickButton(root, 'Kontynenty');
    const correctAnswer = findCorrectContinent(root);
    const wrongButton = getOptionButtons(root).find((button) => button.textContent !== correctAnswer);

    wrongButton.click();

    expect(wrongButton.classList.contains('wrong')).toBe(true);
    expect(findButton(root, correctAnswer).classList.contains('correct')).toBe(true);
    expect(root.querySelector('.feedback').textContent).toBe(`Źle. Poprawna odpowiedź: ${correctAnswer}`);
  });

  it('przycisk "Dalej" przechodzi do kolejnego pytania', () => {
    clickButton(root, 'Kontynenty');
    clickButton(root, findCorrectContinent(root));

    clickButton(root, 'Dalej');

    expect(root.querySelector('.progress').textContent).toBe(`Pytanie 2 / ${TEST_QUESTION_COUNT}`);
    expect(getOptionButtons(root).some((button) => button.disabled)).toBe(false);
  });

  it('po samych poprawnych odpowiedziach pokazuje wynik 100%', () => {
    clickButton(root, 'Kontynenty');

    answerAllContinentsCorrectly(root);

    expect(root.querySelector('h1').textContent).toBe('Koniec quizu: Kontynenty');
    expect(root.querySelector('.score').textContent).toBe(
      `Twój wynik: ${TEST_QUESTION_COUNT} / ${TEST_QUESTION_COUNT} (100%)`,
    );
    expect(root.querySelector('.comment').textContent).toBe('Perfekcyjnie!');
  });

  it('po samych błędnych odpowiedziach pokazuje wynik 0%', () => {
    clickButton(root, 'Kontynenty');

    answerAllContinentsWrong(root);

    expect(root.querySelector('.score').textContent).toBe(`Twój wynik: 0 / ${TEST_QUESTION_COUNT} (0%)`);
    expect(root.querySelector('.comment').textContent).toBe('Spróbuj jeszcze raz!');
  });

  it('quiz o flagach pokazuje obrazek flagi kraju z poprawnej odpowiedzi', () => {
    clickButton(root, 'Flagi');
    const flagImage = root.querySelector('.question-image');

    // Kraj odczytany z adresu obrazka musi być poprawną odpowiedzią
    const shownCountry = sampleCountries.find((country) => flagImage.src === getFlagImageUrl(country.code));
    clickButton(root, shownCountry.name);

    expect(root.querySelector('.feedback').textContent).toBe('Dobrze!');
  });
});
