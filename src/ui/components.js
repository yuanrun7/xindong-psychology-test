import { coverArt, icon } from './icons.js';

export function Header() {
  return `
    <header class="site-header">
      <a class="brand" href="/" data-link aria-label="心动心理测试首页">
        <span class="brand-mark">${icon('heart', '心动品牌标志')}</span>
        <span>心动</span>
      </a>
      <nav class="main-nav" aria-label="主导航">
        <a href="/tests" data-link>全部测试</a>
        <a class="icon-link" href="/info" data-link aria-label="关于、隐私与客服">${icon('info', '关于与帮助')}</a>
      </nav>
    </header>`;
}

export function TestCard(item) {
  const isAvailable = Boolean(item.quizId);
  const content = `
    <div class="test-cover test-cover-${item.theme}">
      ${coverArt(`${item.title}抽象心形封面`)}
      <span class="test-tag">${item.tag}</span>
    </div>
    <div class="test-card-body">
      <p class="test-meta">${item.participants}</p>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <span class="text-link">${isAvailable ? `去测试 ${icon('arrow', `进入${item.title}`, 'icon icon-inline')}` : '即将上线'}</span>
    </div>`;

  return `
    <article class="test-card${isAvailable ? '' : ' is-coming-soon'}" data-test-card>
      ${isAvailable
        ? `<a href="/quiz?id=${item.quizId}" data-link aria-label="开始${item.title}">${content}</a>`
        : `<div class="test-card-content" aria-label="${item.title}，即将上线">${content}</div>`}
    </article>`;
}

export function AdBanner() {
  return `
    <aside class="ad-banner" aria-label="广告占位">
      <span class="ad-label">广告</span>
      <div><strong>让好内容在这里被看见</strong><p>轻量展示位 · 不遮挡你的测试体验</p></div>
    </aside>`;
}

export function Footer() {
  return `
    <footer class="site-footer">
      <div>
        <a class="footer-brand" href="/" data-link>心动心理测试</a>
        <p>温柔认识自己，也温柔理解爱。</p>
      </div>
      <nav aria-label="页脚导航">
        <a href="/tests" data-link>全部测试</a>
        <a href="/info" data-link>关于与隐私</a>
        <span class="footer-demo-support">在线客服（演示）</span>
      </nav>
      <p class="copyright">© 2026 心动 · 趣味测试仅供娱乐</p>
    </footer>`;
}

export function ComplianceNote() {
  return `
    <p class="compliance-note">
      ${icon('shield', '娱乐测试说明')}
      <span><strong>趣味测试仅供娱乐</strong>，结果用于自我探索与话题分享，不构成心理或医疗诊断。</span>
    </p>`;
}
