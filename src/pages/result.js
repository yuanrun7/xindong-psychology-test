import { getSummary } from '../domain/scoring.js';
import { copyShareText, saveReportPoster } from '../domain/share.js';
import { AdBanner, ComplianceNote, Footer, Header } from '../ui/components.js';
import { drawRadar } from '../ui/radar.js';

const dimensions = [
  { key: 'warmth', label: '温暖表达', copy: '你愿意让喜欢被看见，关系里的柔软回应是你的天赋。', tone: 'nourish' },
  { key: 'understanding', label: '理解共情', copy: '你能接住情绪，也愿意从对方的视角重新看见问题。', tone: 'nourish' },
  { key: 'guidance', label: '正向引导', copy: '面对分歧时，你更擅长把彼此带回可以讨论的方向。', tone: 'nourish' },
  { key: 'companionship', label: '稳定陪伴', copy: '重要时刻愿意在场，让你的关系拥有踏实的底色。', tone: 'nourish' },
  { key: 'loyalty', label: '专一投入', copy: '你重视承诺与边界，会认真守护被双方确认的关系。', tone: 'nourish' },
  { key: 'coldViolence', label: '冷处理', copy: '压力升高时可能暂时关闭表达，适合练习说明需要的暂停时间。', tone: 'growth' },
  { key: 'scoreKeeping', label: '翻旧账', copy: '旧的不安偶尔会重返现场，及时说出真实需要比累计分数更有力量。', tone: 'growth' },
  { key: 'sarcasm', label: '反话防御', copy: '受伤时可能用反话保护自己，直接而温柔的表达会更容易被理解。', tone: 'growth' },
  { key: 'detachment', label: '抽离疏远', copy: '冲突里你可能先退回安全距离，约定重新连接的时间会更安心。', tone: 'growth' },
  { key: 'thirdParty', label: '第三方边界', copy: '关系边界需要持续确认，清晰共识能减少猜测与比较。', tone: 'growth' },
];

const demoPartnerScores = [66, 82, 72, 78, 74, 30, 22, 36, 28, 20];

export function renderResult(input = {}) {
  const result = normalizeResult(input);
  if (!result) return renderEmptyResult();
  const summary = getSummary(result.total);
  const scoreLabel = result.total > 350 ? '高能量滋养型' : result.total >= 0 ? '温柔成长型' : '关系防御型';
  const possession = getPossessionScores(result.scores);

  return `
    <main class="app-shell result-page">
      ${Header()}
      <div class="result-stage">
        <section class="report-sheet" data-report-poster aria-labelledby="result-title">
          <header class="result-hero">
            <p class="eyebrow">LOVE PERSONALITY REPORT · 恋爱人格报告</p>
            <span class="result-number">NO. 0724</span>
            <h1 id="result-title">你的温柔，有自己的形状</h1>
            <p>这不是给爱下定义，而是一封关于你如何靠近、守护与回应的心动来信。</p>
          </header>

          <section class="summary-grid" aria-label="关系优势与成长课题">
            <article class="summary-card summary-strength">
              <span>RELATIONSHIP GIFT</span>
              <p>你的闪光点</p>
              <strong>${summary.positive}</strong>
            </article>
            <article class="summary-card summary-challenge">
              <span>GROWTH NOTE</span>
              <p>值得被照顾的课题</p>
              <strong>${summary.negative}</strong>
            </article>
          </section>

          <section class="total-card">
            <div class="score-seal">
              <span>你的关系能量总分</span>
              <strong>${Math.round(result.total)}</strong>
              <small>LOVE ENERGY</small>
            </div>
            <div>
              <p class="eyebrow">你的关键词</p>
              <h2>${scoreLabel}</h2>
              <p>你既渴望靠近，也在学习如何保护自己。真正适合你的爱，是表达被听见、边界被尊重。</p>
            </div>
          </section>

          <section class="report-section radar-section" aria-labelledby="radar-title">
            <div class="report-heading">
              <div><p class="eyebrow">01 · RELATION RADAR</p><h2 id="radar-title">十维关系雷达</h2></div>
              <div class="radar-switch" role="group" aria-label="雷达显示模式">
                <button class="is-active" type="button" data-radar-mode="single" aria-pressed="true">只看我</button>
                <button type="button" data-radar-mode="couple" aria-pressed="false">双人对照（演示）</button>
              </div>
            </div>
            <p class="demo-note" data-demo-note hidden>雾蓝数据为固定演示对照，不代表真实伴侣测评结果。</p>
            <div class="radar-wrap">
              <canvas data-radar-canvas width="640" height="640" aria-label="十维关系能力雷达图" aria-describedby="radar-feedback"></canvas>
            </div>
            <p class="radar-feedback" id="radar-feedback" aria-live="polite">触摸或移动到雷达节点，查看维度分数。</p>
            <div class="radar-legend" aria-label="雷达图例"><span><i></i>我的得分</span><span><i></i>演示对照</span></div>
            <div class="radar-data">
              <h3>雷达数据明细</h3>
              <div class="radar-data-scroll">
                <table>
                  <thead><tr><th>关系维度</th><th>我的得分</th><th>演示对照</th></tr></thead>
                  <tbody>
                    ${dimensions.map((dimension, index) => `
                      <tr data-radar-row="${dimension.key}">
                        <th scope="row">${dimension.label}</th>
                        <td>${result.scores[dimension.key]}</td>
                        <td>${demoPartnerScores[index]}</td>
                      </tr>`).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section class="report-section" aria-labelledby="insights-title">
            <div class="report-heading"><div><p class="eyebrow">02 · DIMENSION NOTES</p><h2 id="insights-title">你的十封关系短笺</h2></div></div>
            <div class="dimension-list">
              ${dimensions.map((dimension, index) => dimensionCard(dimension, result.scores[dimension.key], index)).join('')}
            </div>
          </section>

          <section class="report-section possession-section" aria-labelledby="possession-title">
            <div class="report-heading"><div><p class="eyebrow">03 · CLOSENESS PROFILE</p><h2 id="possession-title">占有欲六维侧写</h2></div></div>
            <p class="section-lede">占有并不等于爱，这组数据只帮助你观察亲密需求与边界感的相处方式。</p>
            <div class="possession-chart">
              ${possession.map((item) => `
                <div class="possession-row" data-possession="${item.key}">
                  <span>${item.label}<small>${item.hint}</small></span>
                  <i><b style="width:${item.value}%"></b></i>
                  <strong>${item.value}</strong>
                </div>`).join('')}
            </div>
          </section>

          <blockquote class="result-quote">“好的关系不是把彼此变得一样，而是让两种不同的温柔，都有地方安放。”</blockquote>
        </section>

        <section class="share-panel" aria-labelledby="share-title">
          <p class="eyebrow">KEEP THIS MOMENT</p>
          <h2 id="share-title">把这份心动，留给此刻的你</h2>
          <p>报告仅保存在你的设备与当前链接中，分享前请留意个人信息。</p>
          <div class="share-actions">
            <button class="button button-primary" type="button" data-result-action="poster">保存海报</button>
            <button class="button button-secondary" type="button" data-result-action="copy">复制文案</button>
            <a class="button button-secondary" href="/quiz?id=love-radar" data-link>重新测试</a>
            <button class="button button-secondary" type="button" data-result-action="share">分享报告</button>
          </div>
        </section>
        ${AdBanner()}
        ${ComplianceNote()}
      </div>
      ${Footer()}
    </main>`;
}

export function bindResult(container, input, deps = {}) {
  const result = normalizeResult(input);
  const currentUrl = deps.url ?? globalThis.location?.href ?? '';
  const toast = deps.toast ?? (() => {});
  container.innerHTML = renderResult(result);
  const canvas = container.querySelector?.('[data-radar-canvas]');
  const feedback = container.querySelector?.('#radar-feedback');
  const reportNode = container.querySelector?.('[data-report-poster]');
  let mode = 'single';
  let radar = { points: [] };

  function datasets() {
    const own = { label: '我', values: dimensions.map(({ key }) => result.scores[key]), color: '#D85E89' };
    return mode === 'couple'
      ? [own, { label: '演示对照', values: demoPartnerScores, color: '#7186AD' }]
      : [own];
  }

  function redraw() {
    if (!canvas) return;
    radar = drawRadar(canvas, datasets(), dimensions.map(({ label }) => label));
  }

  function onPointerMove(event) {
    if (!canvas || !feedback || !radar.points.length) return;
    const bounds = canvas.getBoundingClientRect();
    const point = nearestPoint(radar.points, event.clientX - bounds.left, event.clientY - bounds.top);
    if (point.distance <= 28) feedback.textContent = `${point.dataset} · ${point.label} ${Math.round(point.value)} 分`;
  }

  async function onClick(event) {
    const modeButton = event.target.closest?.('[data-radar-mode]');
    if (modeButton) {
      mode = modeButton.dataset.radarMode;
      container.querySelectorAll?.('[data-radar-mode]').forEach((button) => {
        const active = button === modeButton;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      const note = container.querySelector?.('[data-demo-note]');
      if (note) note.hidden = mode !== 'couple';
      redraw();
      return;
    }

    const action = event.target.closest?.('[data-result-action]')?.dataset.resultAction;
    if (!action) return;
    if (action === 'poster') {
      const response = await (deps.saveReportPoster ?? saveReportPoster)(reportNode);
      toast(response.message);
    }
    if (action === 'copy') {
      const response = await (deps.copyShareText ?? copyShareText)(createShareText(result, currentUrl));
      toast(response.message);
    }
    if (action === 'share') {
      const share = deps.share ?? globalThis.navigator?.share?.bind(globalThis.navigator);
      if (share) {
        try {
          await share({ title: '我的心动恋爱人格报告', text: createShareText(result, currentUrl), url: currentUrl });
          return;
        } catch (error) {
          if (error?.name === 'AbortError') return;
        }
      }
      const response = await (deps.copyShareText ?? copyShareText)(createShareText(result, currentUrl));
      toast(`暂不支持系统分享，${response.message}`);
    }
  }

  container.addEventListener('click', onClick);
  canvas?.addEventListener('pointermove', onPointerMove);
  globalThis.window?.addEventListener?.('resize', redraw);
  redraw();

  return {
    redraw,
    destroy() {
      container.removeEventListener('click', onClick);
      canvas?.removeEventListener('pointermove', onPointerMove);
      globalThis.window?.removeEventListener?.('resize', redraw);
    },
  };
}

export function isResultPayload(input) {
  if (!isPlainRecord(input)) return false;
  const source = isPlainRecord(input.scores) ? input.scores : input;
  return dimensions.every(({ key }) => Object.hasOwn(source, key) && typeof source[key] === 'number' && Number.isFinite(source[key]));
}

function normalizeResult(input) {
  if (!isResultPayload(input)) return null;
  const payload = input;
  const source = isPlainRecord(payload.scores) ? payload.scores : payload;
  const scores = Object.fromEntries(dimensions.map(({ key }) => [key, clampScore(source?.[key])]));
  const calculatedTotal = dimensions.reduce((sum, dimension) => sum + scores[dimension.key] * (dimension.tone === 'nourish' ? 1 : -1), 0);
  return { scores, total: calculatedTotal };
}

function isPlainRecord(value) {
  if (value === null || typeof value !== 'object') return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function dimensionCard(dimension, score, index) {
  const level = score >= 70 ? '鲜明' : score >= 40 ? '适中' : '轻柔';
  return `

    <article class="dimension-card dimension-${dimension.tone}" data-dimension="${dimension.key}">
      <span class="dimension-index">${String(index + 1).padStart(2, '0')}</span>
      <div>
        <div class="dimension-title"><h3>${dimension.label}</h3><span>${level}</span><strong>${score}</strong></div>
        <i class="dimension-meter"><b style="width:${score}%"></b></i>
        <p>${dimension.copy}</p>
      </div>
    </article>`;
}

function renderEmptyResult() {
  return `
    <main class="app-shell result-page">
      ${Header()}
      <section class="result-empty" aria-labelledby="empty-result-title">
        <p class="eyebrow">RESULT NOT FOUND</p>
        <h1 id="empty-result-title">暂无可用报告</h1>
        <p>当前链接没有完整结果，且这台设备上也没有可恢复的最近报告。</p>
        <a class="button button-primary" href="/quiz?id=love-radar" data-link>重新开始测试</a>
      </section>
      ${ComplianceNote()}
      ${Footer()}
    </main>`;
}

function getPossessionScores(scores) {
  return [
    { key: 'attention', label: '在意关注', hint: '渴望回应', value: Math.round((scores.companionship + scores.understanding) / 2) },
    { key: 'exclusive', label: '关系专属', hint: '承诺需要', value: Math.round((scores.loyalty + scores.thirdParty) / 2) },
    { key: 'certainty', label: '确定感', hint: '稳定期待', value: Math.round((scores.loyalty + scores.guidance) / 2) },
    { key: 'jealousy', label: '醋意敏感', hint: '比较警觉', value: Math.round((scores.thirdParty + scores.scoreKeeping) / 2) },
    { key: 'control', label: '掌控倾向', hint: '冲突防御', value: Math.round((scores.coldViolence + scores.sarcasm) / 2) },
    { key: 'space', label: '独处空间', hint: '抽离需要', value: Math.round(scores.detachment) },
  ];
}

function nearestPoint(points, x, y) {
  return points.reduce((nearest, point) => {
    const distance = Math.hypot(point.x - x, point.y - y);
    return distance < nearest.distance ? { ...point, distance } : nearest;
  }, { distance: Number.POSITIVE_INFINITY });
}

function shareText(result) {
  const summary = getSummary(result.total);
  return `我的恋爱人格是「${result.total >= 0 ? '温柔成长型' : '关系防御型'}」，关系能量 ${Math.round(result.total)} 分。闪光点：${summary.positive}；成长课题：${summary.negative}。#心动测试`;
}

export function createShareText(input, url = '') {
  const result = normalizeResult(input);
  const link = String(url || '').trim();
  if (!result) return link;
  const text = shareText(result);
  return link ? `${text}\n${link}` : text;
}

function clampScore(value) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.round(Math.min(100, Math.max(0, number))) : 0;
}
