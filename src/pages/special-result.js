import { AdBanner, ComplianceNote, Footer, Header } from '../ui/components.js';
const labels = { symbiosis:'共生需要', exclusivity:'排他需求', verification:'查证冲动', securityDependence:'安全感依赖', boundaries:'边界感', jealousyThreshold:'吃醋阈值', anxiety:'依恋焦虑', avoidance:'依恋回避', values:'价值观', communication:'沟通方式', intimacy:'亲密表达', rhythm:'生活节奏', repair:'冲突修复', future:'未来规划' };
export function renderSpecialResult(result) {
  const title = result.testId === 'possession' ? '你的占有欲，更像一种在意的方式' : result.testId === 'attachment' ? `你的依恋靠近方式：${result.style}` : '你们的心动同频报告';
  const lede = result.testId === 'couple-frequency' ? '这份双人报告只呈现你们此刻的回答差异，适合成为一次温柔对话的起点。' : '结果仅供趣味自我观察，不构成心理或医疗诊断。';
  const rows = Object.entries(result.scores).map(([key, value]) => `<article class="dimension-card"><div class="dimension-title"><h3>${labels[key] || key}</h3><strong>${value}</strong></div><i class="dimension-meter"><b style="width:${value}%"></b></i><p>${specialCopy(key, value)}</p></article>`).join('');
  return `<main class="app-shell result-page">${Header()}<div class="result-stage"><section class="report-sheet"><header class="result-hero"><p class="eyebrow">HEARTBEAT MINI REPORT</p><h1>${title}</h1><p>${lede}</p></header><section class="total-card"><div class="score-seal"><span>${result.testId === 'couple-frequency' ? '心动同频度' : '当前观察分数'}</span><strong>${result.total}</strong><small>/ 100</small></div><div><p class="eyebrow">轻松看看就好</p><h2>${result.total >= 75 ? '很有默契' : result.total >= 50 ? '正在靠近' : '值得聊聊'}</h2><p>分数不是关系好坏的判定，愿意表达与倾听，永远比数字更重要。</p></div></section><section class="report-section"><div class="report-heading"><div><p class="eyebrow">DIMENSION NOTES</p><h2>分项观察</h2></div></div><div class="dimension-list">${rows}</div></section></section><section class="share-panel" aria-labelledby="special-share-title"><p class="eyebrow">KEEP THIS MOMENT</p><h2 id="special-share-title">把此刻的答案，留给自己</h2><div class="share-actions"><a class="button button-primary" href="/quiz?id=${result.testId}" data-link>重新测试</a><button class="button button-secondary" type="button" data-special-share>分享结果</button></div></section>${AdBanner()}${ComplianceNote()}</div>${Footer()}</main>`;
}
function specialCopy(key, value) { if (key === 'boundaries') return value >= 65 ? '你很重视亲密里的自主空间。' : '可以试着把需要的空间说得更具体。'; if (key === 'anxiety') return value >= 60 ? '不确定时，你容易需要更多确认。' : '你较能在关系变化里保持安稳。'; if (key === 'avoidance') return value >= 60 ? '压力来时，你更倾向先退回自己的空间。' : '你通常愿意让亲近发生。'; return value >= 70 ? '这是你此刻较鲜明的关系倾向。' : '这是一个可以慢慢观察的关系信号。'; }

export function bindSpecialResult(container, result, deps = {}) {
  container.innerHTML = renderSpecialResult(result);
  const url = deps.url ?? globalThis.location?.href ?? '';
  const toast = deps.toast ?? (() => {});

  async function onClick(event) {
    if (!event.target.closest?.('[data-special-share]')) return;
    const share = deps.share ?? globalThis.navigator?.share?.bind(globalThis.navigator);
    const text = `我的心动测试结果是 ${result.total}/100 分，一起来测测吧。#心动心理测试`;
    if (share) {
      try {
        await share({ title: '我的心动测试报告', text, url });
        return;
      } catch (error) {
        if (error?.name === 'AbortError') return;
      }
    }
    const copy = deps.copy ?? (async (value) => globalThis.navigator?.clipboard?.writeText(value));
    try {
      await copy(`${text}\n${url}`.trim());
      toast('分享文案与链接已复制');
    } catch {
      toast('请复制浏览器地址分享给好友');
    }
  }

  container.addEventListener('click', onClick);
  return { destroy: () => container.removeEventListener('click', onClick) };
}
