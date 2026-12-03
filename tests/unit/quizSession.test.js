import { beforeEach, describe, expect, it } from 'vitest';
import { QuizSession } from '../../src/core/quizSession.js';

function makeQuestion(correctAnswer) {
  return { prompt: { text: `Pytanie o ${correctAnswer}` }, options: [correctAnswer, 'X', 'Y', 'Z'], correctAnswer };
}

describe('QuizSession', () => {
  let session;

  beforeEach(() => {
    session = new QuizSession([makeQuestion('A'), makeQuestion('B'), makeQuestion('C')]);
  });

  it('nie pozwala utworzyć quizu bez pytań', () => {
    expect(() => new QuizSession([])).toThrow('co najmniej jedno pytanie');
  });

  it('zaczyna od pierwszego pytania z wynikiem 0', () => {
    expect(session.questionNumber).toBe(1);
    expect(session.currentQuestion.correctAnswer).toBe('A');
    expect(session.score).toBe(0);
    expect(session.isFinished).toBe(false);
  });

  it('nalicza punkt za poprawną odpowiedź i przechodzi dalej', () => {
    const result = session.submitAnswer('A');

    expect(result).toEqual({ isCorrect: true, correctAnswer: 'A' });
    expect(session.score).toBe(1);
    expect(session.questionNumber).toBe(2);
  });

  it('nie nalicza punktu za błędną odpowiedź i zwraca poprawną', () => {
    const result = session.submitAnswer('X');

    expect(result).toEqual({ isCorrect: false, correctAnswer: 'A' });
    expect(session.score).toBe(0);
  });

  it('kończy się po ostatnim pytaniu i blokuje kolejne odpowiedzi', () => {
    session.submitAnswer('A');
    session.submitAnswer('B');
    session.submitAnswer('C');

    expect(session.isFinished).toBe(true);
    expect(session.currentQuestion).toBeNull();
    expect(() => session.submitAnswer('A')).toThrow('zakończony');
  });

  it('zwraca podsumowanie z wynikiem procentowym', () => {
    session.submitAnswer('A');
    session.submitAnswer('X');
    session.submitAnswer('C');

    const summary = session.getSummary();

    expect(summary.score).toBe(2);
    expect(summary.total).toBe(3);
    expect(summary.percentage).toBe(67);
    expect(summary.answers).toHaveLength(3);
  });
});
