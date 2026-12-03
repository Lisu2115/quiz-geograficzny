/**
 * Stan jednej rozgrywki: które pytanie jest aktualne, jakie odpowiedzi padły
 * i ile punktów zdobył gracz. Klasa nie wie nic o HTML, dzięki czemu
 * łatwo ją testować i używać w różnych widokach.
 */
export class QuizSession {
  #questions;
  #currentIndex = 0;
  #answerHistory = [];

  /**
   * @param {import('./questionFactory.js').Question[]} questions
   */
  constructor(questions) {
    if (!Array.isArray(questions) || questions.length === 0) {
      throw new Error('Quiz musi zawierać co najmniej jedno pytanie');
    }
    this.#questions = questions;
  }

  get isFinished() {
    return this.#currentIndex >= this.#questions.length;
  }

  /** Aktualne pytanie albo null, gdy quiz się skończył. */
  get currentQuestion() {
    return this.isFinished ? null : this.#questions[this.#currentIndex];
  }

  /** Numer aktualnego pytania liczony od 1 (do wyświetlenia "Pytanie 3 / 10"). */
  get questionNumber() {
    return this.#currentIndex + 1;
  }

  get totalQuestions() {
    return this.#questions.length;
  }

  get score() {
    return this.#answerHistory.filter((entry) => entry.isCorrect).length;
  }

  /**
   * Zapisuje odpowiedź na aktualne pytanie i przechodzi do następnego.
   * @param {string} answer
   * @returns {{ isCorrect: boolean, correctAnswer: string }}
   */
  submitAnswer(answer) {
    if (this.isFinished) {
      throw new Error('Quiz został już zakończony');
    }
    const question = this.currentQuestion;
    const isCorrect = answer === question.correctAnswer;

    this.#answerHistory.push({ question, givenAnswer: answer, isCorrect });
    this.#currentIndex++;

    return { isCorrect, correctAnswer: question.correctAnswer };
  }

  /**
   * Podsumowanie rozgrywki do wyświetlenia na ekranie wyniku.
   * @returns {{ score: number, total: number, percentage: number, answers: Object[] }}
   */
  getSummary() {
    const total = this.totalQuestions;
    return {
      score: this.score,
      total,
      percentage: Math.round((this.score / total) * 100),
      answers: [...this.#answerHistory],
    };
  }
}
