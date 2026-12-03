import { createElement, replaceContent } from './dom.js';

/**
 * Ekran pojedynczego pytania. Po kliknięciu odpowiedzi przyciski są blokowane,
 * poprawna odpowiedź podświetla się na zielono, błędna na czerwono,
 * a gracz przechodzi dalej przyciskiem "Dalej".
 *
 * @param {HTMLElement} container
 * @param {Object} params
 * @param {import('../core/questionFactory.js').Question} params.question
 * @param {number} params.questionNumber
 * @param {number} params.totalQuestions
 * @param {Object} handlers
 * @param {(answer: string) => { isCorrect: boolean, correctAnswer: string }} handlers.onAnswer
 * @param {() => void} handlers.onNext
 */
export function renderQuestion(container, { question, questionNumber, totalQuestions }, { onAnswer, onNext }) {
  const feedback = createElement('p', { className: 'feedback', attributes: { 'aria-live': 'polite' } });
  const nextButton = createElement('button', {
    className: 'next-button',
    text: 'Dalej',
    attributes: { hidden: '' },
    events: { click: onNext },
  });

  const optionButtons = question.options.map((option) =>
    createElement('button', {
      className: 'option-button',
      text: option,
      events: { click: () => handleAnswer(option) },
    }),
  );

  function handleAnswer(selectedOption) {
    const { isCorrect, correctAnswer } = onAnswer(selectedOption);

    for (const button of optionButtons) {
      button.disabled = true;
      if (button.textContent === correctAnswer) button.classList.add('correct');
      else if (button.textContent === selectedOption) button.classList.add('wrong');
    }

    feedback.textContent = isCorrect ? 'Dobrze!' : `Źle. Poprawna odpowiedź: ${correctAnswer}`;
    nextButton.hidden = false;
    nextButton.focus();
  }

  const promptElements = [createElement('h2', { className: 'question-text', text: question.prompt.text })];
  if (question.prompt.imageUrl) {
    promptElements.unshift(
      createElement('img', {
        className: 'question-image',
        attributes: { src: question.prompt.imageUrl, alt: 'Obrazek do pytania' },
      }),
    );
  }

  replaceContent(
    container,
    createElement('p', { className: 'progress', text: `Pytanie ${questionNumber} / ${totalQuestions}` }),
    ...promptElements,
    createElement('div', { className: 'option-list' }, optionButtons),
    feedback,
    nextButton,
  );
}
