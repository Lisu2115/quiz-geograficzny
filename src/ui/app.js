import { QuizSession } from '../core/quizSession.js';
import { renderMenu } from './menuView.js';
import { renderQuestion } from './questionView.js';
import { renderResult } from './resultView.js';

export const DEFAULT_QUESTION_COUNT = 10;

/**
 * Łączy logikę quizu z widokami i steruje przejściami między ekranami:
 * menu -> pytania -> wynik -> (menu albo ponowna gra).
 *
 * Zależności (moduły, dane, generator losowy) są przekazywane z zewnątrz,
 * dzięki czemu w testach integracyjnych można podać własne dane.
 *
 * @param {HTMLElement} rootElement
 * @param {Object} dependencies
 * @param {Object[]} dependencies.modules
 * @param {Object[]} dependencies.countries
 * @param {number} [dependencies.questionCount]
 * @param {() => number} [dependencies.random]
 */
export function createApp(rootElement, { modules, countries, questionCount = DEFAULT_QUESTION_COUNT, random = Math.random }) {
  function showMenu() {
    renderMenu(rootElement, modules, startQuiz);
  }

  function startQuiz(quizModule) {
    const questions = quizModule.buildQuestions(countries, questionCount, random);
    showNextStep(new QuizSession(questions), quizModule);
  }

  /** Pokazuje aktualne pytanie albo, gdy pytania się skończyły, ekran wyniku. */
  function showNextStep(session, quizModule) {
    if (session.isFinished) {
      renderResult(rootElement, quizModule, session.getSummary(), {
        onRestart: () => startQuiz(quizModule),
        onBackToMenu: showMenu,
      });
      return;
    }

    renderQuestion(
      rootElement,
      {
        question: session.currentQuestion,
        questionNumber: session.questionNumber,
        totalQuestions: session.totalQuestions,
      },
      {
        onAnswer: (answer) => session.submitAnswer(answer),
        onNext: () => showNextStep(session, quizModule),
      },
    );
  }

  return { showMenu, startQuiz };
}
