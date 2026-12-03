import './style.css';
import { countries } from './data/countries.js';
import { quizModules } from './modules/index.js';
import { createApp } from './ui/app.js';

// Punkt wejścia aplikacji: podpina aplikację pod element #app w index.html.
const app = createApp(document.querySelector('#app'), {
  modules: quizModules,
  countries,
});

app.showMenu();
