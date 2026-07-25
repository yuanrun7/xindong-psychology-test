const score = (answers, questions, dimensions) => Object.fromEntries(dimensions.map((dimension) => {
  const items = questions.filter((item) => item.dimension === dimension);
  const value = items.reduce((sum, item) => { const raw = Number(answers[item.id]) || 1; return sum + (item.reverse ? 6 - raw : raw); }, 0);
  return [dimension, Math.round(((value / items.length - 1) / 4) * 100)];
}));

const createQuestions = (prefix, dimensions, statements) => statements.map((text, index) => ({ id: `${prefix}${index + 1}`, dimension: dimensions[index % dimensions.length], text }));
const possessionDimensions = ['symbiosis', 'exclusivity', 'verification', 'securityDependence', 'boundaries', 'jealousyThreshold'];
const attachmentDimensions = ['anxiety', 'avoidance'];
const coupleDimensions = ['values', 'communication', 'intimacy', 'rhythm', 'repair', 'future'];

export const possessionQuestions = createQuestions('p', possessionDimensions, [
  '对方忙碌时，我会很在意自己是不是仍被放在心上。','我喜欢两个人的日常有很多可以一起完成的事。','对方和新朋友走得近时，我会反复琢磨细节。','我需要明确的回应，才会感到关系稳定。','我愿意为彼此保留各自的朋友、爱好和独处时间。','我看到可能让人误会的互动时，会立刻感到不安。',
  '我希望伴侣能把重要的情绪第一时间告诉我。','我在意两人对暧昧边界的约定是否清楚。','不确定时，我会想通过提问确认事情的真实情况。','对方及时说明行程会让我安心。','即使亲密，我也尊重对方不想分享的部分。','我会因为伴侣对别人特别热情而有些吃醋。',
  '我享受两个人彼此依靠，也能各自完成自己的生活。','我希望我们对公开关系的方式有共同共识。','我会先表达担心，而不是偷偷翻看或试探。','我能从自己的节奏里获得安全感。','发生分歧时，我能分清关心与控制的边界。','醋意出现时，我通常能用直接沟通来安放它。',
]);

export const attachmentQuestions = createQuestions('a', attachmentDimensions, [
  '关系里对方回复变慢时，我容易担心自己被忽略。','当关系变得很亲近时，我有时会想退回一点距离。','我会反复确认对方是不是还像以前一样在乎我。','我不太习惯把脆弱或需要完全交给对方。','有矛盾时，我担心对方会因此不再爱我。','我更习惯自己消化情绪，而不是立即寻求陪伴。',
  '我需要明确的承诺，才能放下心里的猜测。','别人太靠近我的内心时，我会有一点不自在。','我会把关系中的小变化理解成可能的危险信号。','我希望保留足够的私人空间与决定权。','暂时失联会让我产生很多不安的联想。','我觉得过度依赖会让我失去自己。',
  '我能在想念对方时自然表达，而不担心被嫌麻烦。','我能在亲密和独处之间找到舒服的节奏。','我相信问题可以沟通，不必靠猜测证明爱。','我愿意让对方知道真实的我，也尊重彼此界限。','被安慰时，我通常能接住这份善意。','需要帮助时，我能直接说出自己的需要。',
]).map((item, index) => index >= 12 ? { ...item, reverse: true } : item)

const coupleBaseStatements = [
  '我们对金钱、家庭和重要原则有机会好好聊清楚。','遇到误会时，我愿意先说明自己的感受和需求。','我会主动表达欣赏、感谢或喜欢。','我期待的相处频率和独处时间比较清楚。','争执后，我愿意一起找回连接而不是冷着。','我愿意和对方讨论接下来一两年的生活方向。',
  '我尊重对方与我不同的生活选择。','我能认真听完对方，而不是急着反驳。','我知道什么样的陪伴会让自己感到被爱。','我愿意为共同时间留出安排。','我能为自己的语气道歉，也愿意接受修复。','我期待的关系承诺可以被具体地说出来。',
  '我能接受两个人不完全一致，但愿意建立共识。','我在压力大时仍愿意告诉对方我的状态。','我愿意给拥抱、回应和肯定。','我会尊重彼此的工作、朋友和个人节奏。','我相信冲突可以成为更了解彼此的机会。','我愿意把未来计划拆成可以一起完成的小事。',
];
export const coupleQuestions = ['a', 'b'].flatMap((person) => coupleBaseStatements.map((text, index) => ({ id: `${person}c${index + 1}`, dimension: coupleDimensions[index % coupleDimensions.length], text: `${person === 'a' ? '第一位作答者' : '第二位作答者'}：${text}` })));

export function calculatePossession(answers) { const scores = score(answers, possessionQuestions, possessionDimensions); const total = Math.round(Object.values(scores).reduce((a,b) => a+b,0) / possessionDimensions.length); return { testId: 'possession', scores, total }; }
export function calculateAttachment(answers) { const scores = score(answers, attachmentQuestions, attachmentDimensions); const anxiety = scores.anxiety; const avoidance = scores.avoidance; const style = anxiety < 50 && avoidance < 50 ? '安全型靠近' : anxiety >= 50 && avoidance < 50 ? '焦虑型靠近' : anxiety < 50 && avoidance >= 50 ? '回避型靠近' : '矛盾型靠近'; return { testId: 'attachment', scores, total: Math.round(100 - (anxiety + avoidance) / 2), style }; }
export function calculateCouple(answers) { const a = score(Object.fromEntries(coupleQuestions.filter(q=>q.id.startsWith('a')).map(q=>[q.id.replace(/^a/, 'b'), answers[q.id]])), coupleQuestions.filter(q=>q.id.startsWith('b')), coupleDimensions); const b = score(Object.fromEntries(coupleQuestions.filter(q=>q.id.startsWith('b')).map(q=>[q.id, answers[q.id]])), coupleQuestions.filter(q=>q.id.startsWith('b')), coupleDimensions); const scores = Object.fromEntries(coupleDimensions.map(key => [key, Math.max(0, 100 - Math.abs(a[key] - b[key]) * 1.25)])); const total = Math.round(Object.values(scores).reduce((x,y)=>x+y,0)/coupleDimensions.length); return { testId: 'couple-frequency', scores, individual: { a, b }, total }; }

export const extendedTests = {
  possession: { id: 'possession', title: '恋爱占有欲六维测试', questions: possessionQuestions, calculate: calculatePossession },
  attachment: { id: 'attachment', title: '依恋型人格测试', questions: attachmentQuestions, calculate: calculateAttachment },
  'couple-frequency': { id: 'couple-frequency', title: '情侣匹配度双人测试', questions: coupleQuestions, calculate: calculateCouple },
};

