import { createElement, replaceContent } from './dom.js';

/**
 * Dobiera komentarz do wyniku procentowego.
 * @param {number} percentage
 * @returns {string}
 */
export function getResultComment(percentage) {
  if (percentage === 100) return 'Perfekcyjnie!';
  if (percentage >= 70) return 'Świetny wynik!';
  if (percentage >= 40) return 'Nieźle, ale da się lepiej.';
  return 'Spróbuj jeszcze raz!';
}

/**
 * Ekran końcowy z wynikiem rozgrywki.
 * @param {HTMLElement} container
 * @param {Object} quizModule
 * @param {{ score: number, total: number, percentage: number }} summary
 * @param {{ onRestart: () => void, onBackToMenu: () => void }} handlers
 */
export function renderResult(container, quizModule, summary, { onRestart, onBackToMenu }) {
  replaceContent(
    container,
    createElement('h1', { text: `Koniec quizu: ${quizModule.title}` }),
    createElement('p', {
      className: 'score',
      text: `Twój wynik: ${summary.score} / ${summary.total} (${summary.percentage}%)`,
    }),
    createElement('p', { className: 'comment', text: getResultComment(summary.percentage) }),
    createElement('div', { className: 'result-actions' }, [
      createElement('button', { className: 'restart-button', text: 'Zagraj ponownie', events: { click: onRestart } }),
      createElement('button', { className: 'menu-button', text: 'Wróć do menu', events: { click: onBackToMenu } }),
    ]),
  );
}
