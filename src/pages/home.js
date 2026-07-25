import { testCatalog } from '../data/tests.js';
import { icon } from '../ui/icons.js';
import { AdBanner, ComplianceNote, Footer, Header, TestCard } from '../ui/components.js';

function reportPreview() {
  const dimensions = [
    ['温柔回应', 88],
    ['坚定专一', 76],
    ['情绪共鸣', 92],
  ];

  return `
    <div class="report-preview" aria-label="恋爱人格报告预览">
      <div class="preview-topline"><span>报告预览</span><span class="preview-chip">心动型人格</span></div>
      <div class="preview-score">
        <span class="score-orbit">${icon('heart', '心动指数')}</span>
        <div><strong>86</strong><small>心动指数</small></div>
      </div>
      <div class="preview-bars">
        ${dimensions.map(([label, score]) => `
          <div><span>${label}</span><i><b style="width:${score}%"></b></i><em>${score}</em></div>`).join('')}
      </div>
      <p>“你把爱藏在细节里，也愿意让关系慢慢长出安全感。”</p>
    </div>`;
}

export function renderHome() {
  return `
    <main class="app-shell home-page">
      ${Header()}
      <section class="home-hero" aria-labelledby="home-title">
        <div class="hero-copy">
          <p class="eyebrow">${icon('sparkles', '闪光装饰')} 今天，也靠近真实的自己一点</p>
          <h1 id="home-title">读懂你的心动，<br><span>也读懂爱的方式</span></h1>
          <p class="hero-lede">用一杯咖啡的时间，看见你在关系里的天赋、期待与小小课题。</p>
          <div class="hero-actions">
            <a class="button button-primary button-large" href="/quiz" data-link>开启我的心动测试 ${icon('arrow', '开始测试', 'icon icon-inline')}</a>
            <span>25 题 · 约 3 分钟 · 本地保存</span>
          </div>
        </div>
        <div class="preview-wrap">
          <span class="float-note float-note-one">专属解读</span>
          <span class="float-note float-note-two">适合分享</span>
          ${reportPreview()}
        </div>
      </section>

      <section class="discovery-section" aria-labelledby="featured-title">
        <div class="section-heading">
          <div><p class="eyebrow">HEARTBEAT PICKS</p><h2 id="featured-title">此刻，想了解哪一种自己？</h2></div>
          <a class="text-link" href="/tests" data-link>查看全部 ${icon('arrow', '查看全部测试', 'icon icon-inline')}</a>
        </div>
        <div class="test-rail" aria-label="精选测试，横向滑动查看更多">
          ${testCatalog.slice(0, 4).map(TestCard).join('')}
        </div>
      </section>

      ${AdBanner()}

      <section class="share-story" aria-labelledby="share-title">
        <div class="share-symbol">${icon('heart', '分享心动话题')}</div>
        <div><p class="eyebrow">把心动说出来</p><h2 id="share-title">你的答案，也许正是她想听见的故事</h2><p>完成后带上 <strong>#心动测试</strong> 分享报告，和朋友交换彼此看待爱的方式。</p></div>
      </section>

      ${ComplianceNote()}
      ${Footer()}
    </main>`;
}
