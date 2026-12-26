# K Ecosys UI

`@lkz/k-ecosys-ui` 为 lkztools.top、Kakushi 和 Blog 提供纯 CSS 视觉层与 React 19 组件。

## 本地联调

在与三个站点平级的 `K-Ecosys-UI` 目录执行 `npm ci`。安装会构建 JS、类型声明和首屏脚本的字符串入口。修改源码后执行 `npm run build`，再在消费站点刷新本地依赖。Next.js 和 Blog 使用 `npm install --install-links`，Kakushi 使用 `pnpm install --force` 刷新本地副本。

## 样式与组件

| 入口 | 用途 |
| --- | --- |
| `@lkz/k-ecosys-ui/tokens.css` | 亮暗色、Blueprint Steel 强调色（`--accent`/`--focus`/`--card-glow`）、语义色、边框、圆角、阴影、字体栈和缓动变量 |
| `@lkz/k-ecosys-ui/shell.css` | `lkz-grid-background`、卡片、页头（含 `lkz-page-header`）、导航、滑块、页脚与基础表单/选区交互样式 |
| `@lkz/k-ecosys-ui/site-header` | 页头卡片容器，调用方提供站点内容与导航 |
| `@lkz/k-ecosys-ui/site-footer` | 署名、版权和构建版本 |
| `@lkz/k-ecosys-ui/segment-group` | 接收标签、选项数量和当前索引的分段容器 |
| `@lkz/k-ecosys-ui/theme-switch` | 三态设备主题，或由站点接管的四态主题控件 |

先加载 tokens、shell，再加载站点自己的样式。字体文件由站点提供。分段选项使用 `lkz-segment-choice`，操作按钮设置 `aria-pressed`，导航项设置 `aria-current="page"`。

`@lkz/k-ecosys-ui/theme-init` 导出首屏脚本字符串，适合 Next.js 或 Astro 在 `<head>` 内联。严格 CSP 的站点可把 `@lkz/k-ecosys-ui/theme-init.js` 作为同源经典脚本同步加载。默认读取 `theme-mode` 并跟随设备。设置 `data-lkz-theme-default="auto"` 开启自动模式，`data-lkz-solar-cache` 可指定站点的当日日出日落缓存键。应用日出日落策略的站点传入 `solar managed` 或以 `mode` 和 `onChange` 控制 ThemeSwitch。`managed` 会派发 `themeModeChange` 事件，站点将最终模式写入 `document.documentElement.dataset.themeMode`。

## 通用组件（v0.3.0）

新增控件使用 React 19 和 Tailwind CSS 4。仅使用原有页头、页脚、主题和分段组件的站点可继续只加载 tokens 与 shell。使用新组件时，在站点 CSS 入口按以下顺序加载，并按 CSS 文件位置调整扫描路径。

```css
@import "tailwindcss";
@import "@lkz/k-ecosys-ui/tokens.css";
@import "@lkz/k-ecosys-ui/shell.css";
@import "@lkz/k-ecosys-ui/controls.css";
@source "../node_modules/@lkz/k-ecosys-ui/dist";
```

组件均可从包根或下表的子路径导入。按钮、输入框、复选行也可使用 tool-kit 导出的样式常量。

| 子路径 | 组件和职责 |
| --- | --- |
| tool-kit | ToolPanel、ToolBadge、ToolField、ToolInput、ToolTextarea、ToolButton、ToolIconButton、ToolEmptyState、ToolNotice、CopyButton |
| select-menu | SelectMenu、SelectOption 类型，支持键盘导航、选项说明与透明背景 |
| language-switcher | LanguageSwitcher，传入 lang 与 hrefs.zh、hrefs.en |
| page-url | PageUrl，传入显示路径 path、复制目标 url、label 与 copiedLabel |
| page-shell | PageShell，传入返回地址和标签、标题、address 与 actions 插槽 |
| interactive-tool-card | InteractiveToolCard，支持外链与指针反馈 |
| tool-card | ToolCard，传入图标节点、编号、标题和地址，可用 cardComponent 注入路由适配器 |
| corner-frame | CornerFrame，内容角框 |
| progressive-background | ProgressiveBackground，预览图和完整背景渐进加载 |

默认链接使用原生 a。LanguageSwitcher、PageShell、InteractiveToolCard 支持 linkComponent。Next.js 中给交互卡片注入 Link 时，在客户端组件内完成注入。站点自行处理路由、文案、定位和主题策略。使用 ToolIconButton 时提供 aria-label，表单控件使用 ToolField 或显式标签。

## 发布

执行 npm run typecheck 和 npm run build，更新版本和锁文件后发布 Git 标签。消费站点锁定对应版本，例如 github:kunzhouli/K-Ecosys-UI#v0.3.0。Git 依赖安装时由 prepare 生成导出文件，CI 需要能读取共享仓库。
