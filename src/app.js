import { createRouter } from './router.js';
import { questions } from './data/questions.js';
import { extendedTests } from './data/extended-tests.js';
import { calculateScores } from './domain/scoring.js';
import { createQuizStore, loadResultCache, saveResultCache } from './domain/store.js';
import { bindQuiz } from './pages/quiz.js';
import { bindResult, isResultPayload } from './pages/result.js';
import { bindSpecialResult } from './pages/special-result.js';
import { renderHome } from './pages/home.js';
import { renderTests } from './pages/tests.js';
import { renderInfo } from './pages/info.js';

export const routeRenderers = {
  '/': () => renderHome(),
  '/tests': (searchParams) => renderTests(searchParams),
  '/quiz': () => loadingSkeleton(),
  '/result': () => loadingSkeleton(),
  '/info': () => renderInfo(),
};

const radarDefinition = {
  id: 'love-radar',
  title: '恋爱人格雷达',
  questions,
  calculate: calculateScores,
};

export function bootstrapApp(root = document.querySelector('#app')) {
  let destroyPage = () => {};
  const router = createRouter(Object.keys(routeRenderers), (route) => {
    destroyPage();
    destroyPage = () => {};
    root.setAttribute('aria-busy', 'true');
    const searchParams = new URLSearchParams(window.location.search);

    if (route === '/quiz') {
      const id = searchParams.get('id') || 'love-radar';
      const definition = extendedTests[id] || radarDefinition;
      const quiz = bindQuiz(root, {
        store: createQuizStore(window.localStorage, `heartbeats-quiz-state:${definition.id}`),
        questions: definition.questions,
        testName: definition.title,
        calculateScores: definition.calculate,
        saveResult: (result) => saveResultCache(window.localStorage, result),
        navigate: (path) => router.navigate(path),
        toast: showToast,
      });
      destroyPage = quiz.destroy;
    } else if (route === '/result') {
      const result = readAnyResult(window.location.search, window.localStorage);
      if (result?.testId && extendedTests[result.testId]) {
        const report = bindSpecialResult(root, result, { toast: showToast });
        destroyPage = report.destroy;
      } else {
        const report = bindResult(root, result, { toast: showToast });
        destroyPage = report.destroy;
      }
    } else {
      root.innerHTML = routeRenderers[route](searchParams);
    }

    root.removeAttribute('aria-busy');
  });

  root.innerHTML = loadingSkeleton();
  router.start();
  return { destroy: () => destroyPage(), router };
}

export function loadingSkeleton() {
  return `
    <main class="app-shell loading-shell" data-loading-status="true" aria-label="页面加载中" aria-live="polite">
      <div class="skeleton skeleton-header"></div>
      <div class="skeleton skeleton-title"></div>
      <div class="skeleton skeleton-copy"></div>
      <div class="skeleton skeleton-copy short"></div>
      <div class="skeleton skeleton-action"></div>
    </main>`;
}

function showToast(message) {
  const toast = document.querySelector('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.setTimeout(() => toast.classList.remove('is-visible'), 2400);
}

export function readAnyResult(search, storage = globalThis.localStorage) {
  try {
    const value = new URLSearchParams(search).get('data');
    if (value) {
      const parsed = JSON.parse(value);
      if (isSpecialResultPayload(parsed)) return parsed;
    }
  } catch {
    // A damaged URL may still recover from the last local result.
  }

  const cached = loadResultCache(storage);
  if (isSpecialResultPayload(cached)) return cached;
  return readResultFromQuery(search, storage);
}

function isSpecialResultPayload(value) {
  if (!value || !extendedTests[value.testId] || !Number.isFinite(value.total)) return false;
  if (!value.scores || typeof value.scores !== 'object' || Array.isArray(value.scores)) return false;
  const scores = Object.values(value.scores);
  return scores.length > 0 && scores.every((score) => Number.isFinite(score));
}
export function readResultFromQuery(search, storage = globalThis.localStorage) {
  try {
    const value = new URLSearchParams(search).get('data');
    if (value) {
      const parsed = JSON.parse(value);
      if (isResultPayload(parsed)) return parsed;
    }
  } catch {
    // A damaged URL may still recover from the last local result.
  }
  const cached = loadResultCache(storage);
  return isResultPayload(cached) ? cached : null;
}

if (typeof document !== 'undefined') bootstrapApp();
