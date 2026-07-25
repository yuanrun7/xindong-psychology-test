const positiveDimensions = ['warmth', 'understanding', 'guidance', 'companionship', 'loyalty'];
const negativeDimensions = ['coldViolence', 'scoreKeeping', 'sarcasm', 'detachment', 'thirdParty'];
const dimensions = [...positiveDimensions, ...negativeDimensions];

export function getSummary(total) {
  if (total > 350) return { positive: '全是优点', negative: '无' };
  if (total >= 0) return { positive: '陪伴 / 专一', negative: '翻旧账 / 阴阳怪气' };
  return { positive: '无', negative: '冷暴力' };
}

export function calculateScores(answers, questions) {
  const scores = Object.fromEntries(dimensions.map((dimension) => [dimension, 0]));

  for (const dimension of dimensions) {
    const dimensionQuestions = questions.filter((question) => question.dimension === dimension);
    if (dimensionQuestions.length === 0) continue;

    const total = dimensionQuestions.reduce((sum, question) => sum + normalizeAnswer(answers[question.id]), 0);
    scores[dimension] = ((total / dimensionQuestions.length - 1) / 4) * 100;
  }

  const total = positiveDimensions.reduce((sum, dimension) => sum + scores[dimension], 0)
    - negativeDimensions.reduce((sum, dimension) => sum + scores[dimension], 0);

  return { scores, total, summary: getSummary(total) };
}

function normalizeAnswer(answer) {
  const value = Number(answer);
  if (!Number.isFinite(value)) return 1;
  return Math.min(5, Math.max(1, value));
}
