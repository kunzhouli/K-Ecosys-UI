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

## 发布

用独立 Git 仓库发布源码及锁文件。发布首个版本后，把三个站点的 `file:../K-Ecosys-UI` 换为 `github:kunzhouli/K-Ecosys-UI#v0.1.0` 并重新生成各自的锁文件。Git 依赖安装时由 `prepare` 生成导出文件。分别用干净检出验证冻结锁安装和构建后，再推送各站点的生产分支。CI 需要能读取共享仓库。
