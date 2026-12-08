# Taste Lab 品味实验室

一个像逛展一样的审美小测试。做完会得到一份中文审美报告，还能导出一份"审美导航"（提示词 / Claude Skill），让 AI 按你的审美帮你做设计。

- 逛一圈：22 题
- 慢慢逛：47 题

纯静态网站，没有服务器。答题进度只存在用户自己的浏览器里（localStorage）。

## 本地运行

需要 Node.js 18 以上。

```bash
npm install
npm run dev      # 本地预览
npm test         # 运行测试
npm run build    # 生成网站，输出在 dist/
```

## 部署到 Netlify

- 手动：`npm run build`，把 `dist` 文件夹拖到 https://app.netlify.com/drop
- 自动：在 Netlify 里连接这个仓库，Build command 填 `npm run build`，Publish directory 填 `dist`。之后每次推送都会自动上线。

## 改东西去哪里

| 想改的 | 文件 |
| --- | --- |
| 题目、选项、标签 | `src/data/question-bank.json` |
| 两种模式各包含哪些题 | `src/data/quiz-sequences.json` |
| 选项的中文说明、题目措辞 | `src/engine/content.ts` |
| 真实作品图片的来源和版权信息 | `src/engine/assets.ts`，图片在 `public/art/` |
| 报告里作品的中文标题 | `src/engine/works.ts` |
| 报告的文字 | `src/engine/report.ts`、`src/engine/copy.ts` |
| 导出给 AI 的提示词和审美指南 | `src/engine/outputs.ts` |
| Claude Skill 的说明 | `src/templates/SKILL.md` |
| 网页界面和样式 | `src/ui/`（样式在 `src/ui/styles.css`） |
| 网页样本（菜单、网站、杂志内页等） | `src/specimens/` |

改完题目后记得跑一次 `npm test`，题目数量和各模式的题数在 `src/engine/engine.test.ts` 里有检查。

## 图片版权

`public/art/` 里的作品图片来自大都会艺术博物馆 Open Access 和 Wikimedia Commons 的公有领域作品，来源链接都记在 `src/engine/assets.ts`。
