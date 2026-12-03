import { createElement, replaceContent } from './dom.js';

/**
 * Ekran startowy z listą quizów do wyboru.
 * @param {HTMLElement} container
 * @param {Object[]} modules            moduły quizów (z modules/index.js)
 * @param {(module: Object) => void} onSelectModule
 */
export function renderMenu(container, modules, onSelectModule) {
  const moduleCards = modules.map((module) =>
    createElement(
      'button',
      {
        className: 'module-card',
        attributes: { 'data-module-id': module.id },
        events: { click: () => onSelectModule(module) },
      },
      [
        createElement('h2', { text: module.title }),
        createElement('p', { text: module.description }),
      ],
    ),
  );

  replaceContent(
    container,
    createElement('h1', { text: 'Quiz geograficzny' }),
    createElement('p', { className: 'subtitle', text: 'Wybierz quiz, aby rozpocząć' }),
    createElement('div', { className: 'module-list' }, moduleCards),
  );
}
