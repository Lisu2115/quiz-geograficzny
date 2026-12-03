/**
 * Pomocnicza funkcja do tworzenia elementów DOM bez wstawiania surowego HTML
 * (tekst ustawiamy przez textContent, więc nie ma ryzyka wstrzyknięcia kodu).
 *
 * @param {string} tagName
 * @param {Object} [options]
 * @param {string} [options.className]
 * @param {string} [options.text]
 * @param {Object<string, string>} [options.attributes]
 * @param {Object<string, Function>} [options.events]  np. { click: handler }
 * @param {Node[]} [children]
 * @returns {HTMLElement}
 */
export function createElement(tagName, { className, text, attributes = {}, events = {} } = {}, children = []) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;

  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, value);
  }
  for (const [eventName, handler] of Object.entries(events)) {
    element.addEventListener(eventName, handler);
  }
  element.append(...children);
  return element;
}

/** Zastępuje całą zawartość kontenera podanymi elementami. */
export function replaceContent(container, ...elements) {
  container.replaceChildren(...elements);
}
