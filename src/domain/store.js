const storageKey = 'heartbeats-quiz-state';
const initialState = () => ({ answers: {}, currentIndex: 0 });
const resultStorageKey = 'heartbeats-result-cache';

export function createQuizStore(storage) {
  let state = loadState(storage);

  function save() {
    storage.setItem(storageKey, JSON.stringify(state));
  }

  return {
    getState: () => ({ answers: { ...state.answers }, currentIndex: state.currentIndex }),
    answer(questionId, value) {
      if (!Number.isInteger(value) || value < 1 || value > 5) return;
      state = { ...state, answers: { ...state.answers, [questionId]: value } };
      save();
    },
    goTo(currentIndex) {
      state = { ...state, currentIndex };
      save();
    },
    reset() {
      state = initialState();
      save();
    },
    validate(questionIds) {
      const firstMissing = questionIds.find((id) => !state.answers[id]);
      return { valid: !firstMissing, firstMissing: firstMissing ?? null };
    },
  };
}

function loadState(storage) {
  try {
    const saved = storage.getItem(storageKey);
    if (!saved) return initialState();
    const parsed = JSON.parse(saved);
    if (!isPlainObject(parsed) || !isPlainObject(parsed.answers)) return initialState();
    return { answers: parsed.answers, currentIndex: Number.isInteger(parsed.currentIndex) ? parsed.currentIndex : 0 };
  } catch {
    return initialState();
  }
}

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    && Object.getPrototypeOf(value) === Object.prototype;
}

export function saveResultCache(storage, result) {
  if (!storage?.setItem || !isPlainObject(result) || !isPlainObject(result.scores)) return false;
  try {
    storage.setItem(resultStorageKey, JSON.stringify(result));
    return true;
  } catch {
    return false;
  }
}

export function loadResultCache(storage) {
  if (!storage?.getItem) return null;
  try {
    const parsed = JSON.parse(storage.getItem(resultStorageKey));
    return isPlainObject(parsed) && isPlainObject(parsed.scores) ? parsed : null;
  } catch {
    return null;
  }
}
