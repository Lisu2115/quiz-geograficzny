import { describe, expect, it } from 'vitest';
import { pickRandom, shuffle } from '../../src/core/random.js';
import { createSequenceRandom } from '../helpers.js';

describe('shuffle', () => {
  it('zwraca tablicę z tymi samymi elementami', () => {
    const items = [1, 2, 3, 4, 5];

    const result = shuffle(items);

    expect(result).toHaveLength(items.length);
    expect([...result].sort()).toEqual(items);
  });

  it('nie modyfikuje oryginalnej tablicy', () => {
    const items = [1, 2, 3, 4, 5];

    shuffle(items);

    expect(items).toEqual([1, 2, 3, 4, 5]);
  });

  it('daje ten sam wynik dla tego samego generatora', () => {
    const items = ['a', 'b', 'c', 'd', 'e'];

    const first = shuffle(items, createSequenceRandom());
    const second = shuffle(items, createSequenceRandom());

    expect(first).toEqual(second);
  });
});

describe('pickRandom', () => {
  it('losuje żądaną liczbę różnych elementów', () => {
    const items = ['a', 'b', 'c', 'd', 'e'];

    const result = pickRandom(items, 3);

    expect(result).toHaveLength(3);
    expect(new Set(result).size).toBe(3);
    result.forEach((item) => expect(items).toContain(item));
  });

  it('rzuca błąd, gdy żądamy więcej elementów niż jest dostępnych', () => {
    expect(() => pickRandom([1, 2], 3)).toThrow(RangeError);
  });
});
