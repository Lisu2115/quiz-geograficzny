/**
 * Przewidywalny generator liczb "losowych" do testów.
 * Zwraca kolejne wartości z listy w kółko, więc wynik losowania jest zawsze taki sam.
 * @param {number[]} values liczby z przedziału [0, 1)
 * @returns {() => number}
 */
export function createSequenceRandom(values = [0.1, 0.7, 0.3, 0.9, 0.5]) {
  let index = 0;
  return () => values[index++ % values.length];
}

/** Mały, stały zestaw krajów do testów (niezależny od prawdziwych danych). */
export const sampleCountries = [
  { code: 'pl', name: 'Polska', capital: 'Warszawa', continent: 'Europa' },
  { code: 'de', name: 'Niemcy', capital: 'Berlin', continent: 'Europa' },
  { code: 'jp', name: 'Japonia', capital: 'Tokio', continent: 'Azja' },
  { code: 'eg', name: 'Egipt', capital: 'Kair', continent: 'Afryka' },
  { code: 'br', name: 'Brazylia', capital: 'Brasília', continent: 'Ameryka Południowa' },
  { code: 'au', name: 'Australia', capital: 'Canberra', continent: 'Australia i Oceania' },
];
