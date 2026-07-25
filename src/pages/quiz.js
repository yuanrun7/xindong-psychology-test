import { Header } from '../ui/components.js';

const answerOptions = [
  ['1', '完全不符合'],
  ['2', '比较不符合'],
  ['3', '不确定'],
  ['4', '比较符合'],
  ['5', '完全符合'],
];

export function getProgress(answers, total, questionsOrIds) {
  if (!total) return 0;
  const validIds = questionsOrIds
    ? new Set(questionsOrIds.map((question) => typeof question === 'string' ? question : question.id))
    : new Set(Object.keys(answers));
  const completed = [...validIds].filter((id) => canAdvance(answers, id)).length;
  return Math.min(100, Math.round((completed / total) * 100));
}

export function canAdvance(answers, questionId) {
  return Number.isInteger(answers[questionId]) && answers[questionId] >= 1 && answers[questionId] <= 5;
}

export function renderQuiz({ answers = {}, currentIndex = 0, questions = [], testName = '恋爱人格雷达' }) {
  const safeIndex = Math.max(0, Math.min(currentIndex, Math.max(questions.length - 1, 0)));
  const question = questions[safeIndex];
  if (!question) return '';
  const isLast = safeIndex === questions.length - 1;
  const selected = answers[question.id];

  return `
    <main class="app-shell quiz-page">
      ${Header()}
      <section class="quiz-shell" aria-labelledby="quiz-title">
        <a class="quiz-back" href="/" data-link>← 返回</a>
        <div class="quiz-meta">
          <p class="eyebrow">${testName}</p>
          <div class="quiz-progress" role="progressbar" aria-label="答题进度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${getProgress(answers, questions.length, questions)}"><i style="width:${getProgress(answers, questions.length, questions)}%"></i></div>
          <p>第 ${safeIndex + 1} 题 · 共 ${questions.length} 题</p>
        </div>
        <form class="quiz-question" aria-labelledby="quiz-title">
          <h1 id="quiz-title">${question.text}</h1>
          <fieldset>
            <legend>请选择最符合你此刻感受的答案</legend>
            <div class="quiz-options">
              ${answerOptions.map(([value, label]) => `
                <label class="quiz-option${Number(value) === selected ? ' is-selected' : ''}">
                  <input type="radio" name="quiz-answer" value="${value}"${Number(value) === selected ? ' checked' : ''}>
                  <span><b>${value}</b>${label}</span>
                </label>`).join('')}
            </div>
          </fieldset>
        </form>
        <p class="quiz-disclaimer">本测试仅供趣味娱乐与自我观察，不构成心理或医疗诊断，也不能替代专业诊疗。</p>
        <div class="quiz-actions">
          <button class="button button-secondary" type="button" data-action="previous"${safeIndex === 0 ? ' disabled' : ''}>上一题</button>
          <button class="button button-primary" type="button" data-action="${isLast ? 'submit' : 'next'}">${isLast ? '生成我的恋爱报告' : '下一题'}</button>
        </div>
      </section>
    </main>`;
}

export function bindQuiz(container, deps) {
  const { store, questions, testName, calculateScores, navigate, saveResult = () => {}, toast = () => {} } = deps;
  const questionIds = questions.map((question) => question.id);

  function render() {
    container.innerHTML = renderQuiz({ ...getClampedState(), questions, testName });
  }

  function notifyMissing() {
    const response = { message: '请选择你的答案' };
    const questionNode = container.querySelector?.('.quiz-question');
    if (questionNode) {
      questionNode.classList.remove('is-shaking');
      void questionNode.offsetWidth;
      questionNode.classList.add('is-shaking');
    }
    toast(response.message);
    return response;
  }

  function getClampedState() {
    const state = store.getState();
    const currentIndex = clampIndex(state.currentIndex, questions.length);
    if (currentIndex !== state.currentIndex) store.goTo(currentIndex);
    return { ...state, currentIndex };
  }

  function onChange(event) {
    if (!event.target.matches?.('input[name="quiz-answer"]')) return;
    const question = questions[getClampedState().currentIndex];
    if (!question) return;
    store.answer(question.id, Number(event.target.value));
    render();
  }

  function onClick(event) {
    const action = event.target.closest?.('[data-action]')?.dataset.action;
    if (!action) return;
    event.preventDefault();
    const state = getClampedState();
    const question = questions[state.currentIndex];

    if (action === 'previous') {
      store.goTo(Math.max(0, state.currentIndex - 1));
      render();
      return;
    }

    if (!question || !canAdvance(state.answers, question.id)) return notifyMissing();

    if (action === 'next') {
      store.goTo(Math.min(questions.length - 1, state.currentIndex + 1));
      render();
      return;
    }

    if (action === 'submit') {
      const validation = store.validate(questionIds);
      const invalidQuestion = questions.find((item) => !canAdvance(state.answers, item.id));
      if (!validation.valid || invalidQuestion) {
        const firstMissing = validation.firstMissing ?? invalidQuestion.id;
        store.goTo(questionIds.indexOf(firstMissing));
        render();
        return notifyMissing();
      }
      const result = calculateScores(state.answers, questions);
      saveResult(result);
      navigate(`/result?data=${encodeURIComponent(JSON.stringify(result))}`);
    }
  }

  container.addEventListener('change', onChange);
  container.addEventListener('click', onClick);
  render();
  return {
    render,
    notifyMissing,
    destroy() {
      container.removeEventListener('change', onChange);
      container.removeEventListener('click', onClick);
    },
  };
}

function clampIndex(index, total) {
  if (!total) return 0;
  return Math.max(0, Math.min(Number.isInteger(index) ? index : 0, total - 1));
}
