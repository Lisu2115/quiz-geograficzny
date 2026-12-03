import { beforeEach, describe, expect, it } from 'vitest';
import {
  TEST_QUESTION_COUNT,
  answerAllContinentsCorrectly,
  answerAllContinentsWrong,
  clickButton,
  findButton,
  setUpApp,
} from './appTestUtils.js';

describe('ekran wyniku', () => {
  let root;

  beforeEach(() => {
    ({ root } = setUpApp());
    clickButton(root, 'Kontynenty');
    answerAllContinentsCorrectly(root);
  });

  it('pokazuje przyciski ponownej gry i powrotu do menu', () => {
    expect(findButton(root, 'Zagraj ponownie')).toBeDefined();
    expect(findButton(root, 'Wróć do menu')).toBeDefined();
  });

  it('"Zagraj ponownie" zaczyna ten sam quiz od pierwszego pytania', () => {
    clickButton(root, 'Zagraj ponownie');

    expect(root.querySelector('.progress').textContent).toBe(`Pytanie 1 / ${TEST_QUESTION_COUNT}`);
    expect(root.querySelector('.question-text').textContent).toMatch(/^Na jakim kontynencie leży/);
  });

  it('nowa gra liczy punkty od zera', () => {
    clickButton(root, 'Zagraj ponownie');

    // Pierwsza gra skończyła się wynikiem 3/3; w drugiej odpowiadamy źle na wszystko
    answerAllContinentsWrong(root);

    expect(root.querySelector('.score').textContent).toBe(`Twój wynik: 0 / ${TEST_QUESTION_COUNT} (0%)`);
  });

  it('"Wróć do menu" wraca do listy quizów', () => {
    clickButton(root, 'Wróć do menu');

    expect(root.querySelector('h1').textContent).toBe('Quiz geograficzny');
    expect(root.querySelectorAll('.module-card')).toHaveLength(2);
  });
});
