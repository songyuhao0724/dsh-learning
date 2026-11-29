// 生成公共仓库里的「初始化引导示范页」：docs/demo/初始化向导-示例.html
// 用的是 packages/onboarding 真正的渲染器，所以示范页与产品页永远同源。
// 数据全部是示例数据（张三 / 示例大学），不含任何真实个人信息。
// 用法：node scripts/gen-wizard-demo.mjs   （需要先 pnpm build）
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { checkResources, profileStatus, renderWizardHtml } from '../packages/onboarding/dist/index.js';

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, '..');
const outFile = resolve(repo, 'docs/demo/初始化向导-示例.html');

/** 示例档案：25 个字段全部填写，用于展示「填完之后长什么样」。 */
const values = {
  name: '张三',
  school: '示例大学',
  college: '生命科学学院',
  major: '生物信息学',
  grade: '2026 级',
  className: '生物信息学一班',
  role: '学习委员',
  studentId: '2026000001',
  politicalStatus: '共青团员',
  newsInterest: '要，帮我盯外国资讯',
  newsTopics: 'AI、生物信息、计算机科学、生物医学工程',
  degreeGoal: '考研',
  careerDirections: '医疗健康大数据、医学信息',
  currentFocus: '打好数理与编程基础，大二进老师课题组',
  weeklyHours: 15,
  weakestSkill: '统计推断与 SQL',
  nextDeadline: '生物化学期末，2026-12-20',
  tone: '学长式，直接给判断',
  remindFrequency: '只在到期前提醒',
  reportLength: '给依据，中等篇幅',
  zoteroDbPath: 'C:/Users/demo/Zotero/zotero.sqlite',
  zoteroDataDir: 'C:/Users/demo/Zotero',
  indexDbPath: 'C:/Users/demo/工作区/学习档案/papers.db',
  contactEmail: 'zhang.san@example.edu.cn',
  carsiInstitution: '示例大学',
};

const profile = { version: 1, updatedAt: '2026-11-29T00:00:00.000Z', values };
const status = profileStatus(profile);

// 资源体检用桩函数，结果固定，避免示范页随构建机环境变化。
const report = checkResources(values, {
  exists: (path) => !path.endsWith('papers.db'),
  sizeOf: () => 4_800_000,
});

let html = renderWizardHtml({
  profile,
  status,
  resources: report.items,
  generatedAt: '2026-11-29T00:00:00.000Z',
});

// 顶部加一条横幅，说明这是示范页（产品页本身没有这条）。
// 横幅占掉约 45px 高度，所以顺手把左侧表单的视口高度补偿一下，避免多出一层滚动条。
const banner = `<div style="padding:8px 16px;background:#fff8e1;border-bottom:1px solid #f0d58a;font:13.5px/1.55 system-ui,-apple-system,'Microsoft YaHei',sans-serif;color:#6b4e00">这是公共仓库里的<b>示范页</b>：页面内容全部是示例数据（张三 / 示例大学）。真实使用时由 <code>study_profile_wizard</code> 生成到你工作区的 <code>学习档案/初始化向导.html</code>，填完点「下载 个人档案.json」才会落成你自己的档案。</div>\n<style>#form{max-height:calc(100vh - 250px)}</style>`;
html = html.replace(/(<body[^>]*>)/i, `$1\n${banner}`);

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, html, 'utf8');
console.log(`wrote ${outFile} (${html.length} chars, 完成度 ${status.completion}%)`);