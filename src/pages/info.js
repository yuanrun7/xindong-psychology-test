import { icon } from '../ui/icons.js';
import { Footer, Header } from '../ui/components.js';

const sections = [
  {
    icon: 'heart',
    title: '关于心动',
    copy: '心动是一个为轻盈自我探索而生的趣味心理测试空间。我们希望用温柔、不评判的表达，陪你看见关系中的自己。',
  },
  {
    icon: 'lock',
    title: '隐私与本地存储',
    copy: '你的答题进度和报告默认只保存在当前浏览器的本地存储中。我们不会要求真实姓名，也不会主动上传你的答题明细。',
  },
  {
    icon: 'shield',
    title: '非诊疗声明',
    copy: '本站内容为趣味娱乐与自我探索用途，不能替代专业诊疗、心理评估或个体化建议。如感到持续困扰，请及时寻求专业支持。',
  },
];

export function renderInfo() {
  return `
    <main class="app-shell info-page">
      ${Header()}
      <section class="page-intro info-intro">
        <p class="eyebrow">A GENTLE LITTLE SPACE</p>
        <h1>认真对待你的好奇，<br>也认真守护你的边界</h1>
        <p>这里记录我们如何看待测试、隐私与每一份独特的感受。</p>
      </section>
      <section class="info-grid" aria-label="关于和隐私说明">
        ${sections.map((section, index) => `
          <article class="info-card">
            <span class="info-card-index">0${index + 1}</span>
            <div class="info-card-icon">${icon(section.icon, section.title)}</div>
            <h2>${section.title}</h2>
            <p>${section.copy}</p>
          </article>`).join('')}
      </section>
      <section class="support-card" aria-labelledby="support-title">
        <div class="support-icon">${icon('mail', '在线客服演示入口')}</div>
        <div><p class="eyebrow">WE ARE LISTENING</p><h2 id="support-title">想说的话，可以告诉我们</h2><p>内容建议、隐私问题或使用反馈，都欢迎通过客服入口联系。</p></div>
        <button class="button button-secondary demo-support-button" type="button" aria-label="在线客服，演示功能">在线客服（演示）</button>
      </section>
      ${Footer()}
    </main>`;
}
