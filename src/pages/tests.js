import { testCatalog } from '../data/tests.js';
import { Footer, Header, TestCard } from '../ui/components.js';

const filters = [
  ['popular', '热门'],
  ['personality', '恋爱人格'],
  ['attachment', '依恋关系'],
  ['couple', '情侣互动'],
];

export function renderTests(searchParams = new URLSearchParams()) {
  const requested = searchParams.get('category');
  const active = filters.some(([value]) => value === requested) ? requested : 'popular';
  const visibleTests = active === 'popular' ? testCatalog.slice(0, 4) : testCatalog.filter((item) => item.category === active);
  const activeLabel = filters.find(([value]) => value === active)[1];

  return `
    <main class="app-shell tests-page">
      ${Header()}
      <section class="page-intro">
        <p class="eyebrow">EXPLORE YOUR HEART</p>
        <h1>所有心动，都值得被认真听见</h1>
        <p>从一个轻盈的问题开始，探索你的恋爱人格、依恋方式与相处默契。</p>
      </section>
      <nav class="filter-tabs" aria-label="测试分类">
        ${filters.map(([value, label]) => `
          <a href="/tests?category=${value}" data-link class="${active === value ? 'is-active' : ''}" ${active === value ? 'aria-current="page"' : ''}>${label}</a>`).join('')}
      </nav>
      <section aria-labelledby="catalog-title">
        <div class="section-heading compact">
          <div><p class="eyebrow">CURATED FOR YOU</p><h2 id="catalog-title">${activeLabel}测试</h2></div>
          <span>${visibleTests.length} 项</span>
        </div>
        <div class="test-grid">${visibleTests.map(TestCard).join('')}</div>
      </section>
      ${Footer()}
    </main>`;
}
