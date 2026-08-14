# dsh-theme-switcher

DSH 正式插件（bundle）：在 Web 界面快速切换整体主题、风格与自定义图片背景。
结构参照 `dsh-skill-viewer`：bundle 层自动挂载，客户端模块由宿主直接提供，无需手动编辑配置。

## 功能

- **外观模式**：跟随系统 / 浅色 / 深色（写入 DSH 内置主题偏好，持久化）
- **风格主题**（整体风格 = 配色 + 阴影/发光 + 字体 + 按钮/交互色，与配色主题二选一）：
  - 默认
  - 玻璃拟态（设置弹层真·毛玻璃：遮罩 blur 20px + 半透明面板）
  - 复古纸张（衬线字体、纸感配色）
- **配色主题**：默认、深海蓝、森林绿、暗夜紫、樱花粉、暖阳橙、薄荷绿、极简灰（每套含浅色/深色双变体）
- **自定义背景**：图片（本地上传 FileReader→data URL，或粘贴 URL），cover 铺满主框架、视口固定
- **透明侧边栏**开关、恢复默认
- 主题/风格/侧栏选择**自动保存到浏览器 localStorage**（图片背景除外），重启后自动恢复

## 安装

1. 安装本包（bundle 层自动挂载，无需编辑配置文件）：

   ```bash
   dsh plugin --profile web add https://github.com/Wenjin-111/dsh-theme-switcher.git
   ```

   （profile 名按你的实际配置调整，例如 `demo`；也支持 `dsh plugin --profile web add <tarball>/<本地路径>`）

2. 重启网关：

   ```bash
   dsh-restart
   ```

   重启后刷新页面：设置 → 出现「主题与背景」页。

> ⚠️ 若当前会话中正运行同功能的**动态插件**（`themx-1`），请先停止它，避免设置面板出现重复入口。
> 重启网关会断开当前正在进行的会话，请挑合适的时机执行。

## 卸载

```bash
dsh plugin --profile web remove dsh-theme-switcher
```

## 工作原理

插件并不修改 DSH 任何内置配置：

- **主题切换** = `theme.overrideTokens` 叠加/替换一层 token 覆盖（13 个可覆盖别名 token，含浅色/深色双值，自动跟随明暗模式）；
- **风格主题** = token 覆盖 + 一张 `body` / `body[data-ds-dark-theme]` 作用域的 CSS 变量表（阴影/字体/按钮/交互色等，与产品样式表同构、后加载者生效）；
- **毛玻璃** = 复用产品唯一带 `backdrop-filter` 的落点（设置弹层/图片预览遮罩的 `--dsw-mask-blur`），面板底色半透明浮于模糊背景上；
- 图片背景为浏览器内存态（data URL），不落盘、不持久化；
- 插件卸载时清理 token 层、风格 CSS 与页面样式标签。

## 已知限制

- 圆角、布局、间距、边框粗细为 DSH 组件硬编码，无法通过主题改变；
- 真·毛玻璃仅限设置弹层与图片预览；聊天区菜单/小卡片只有半透明玻璃质感；
- 图片背景不持久化，重启后需重新选择。

## 目录结构

```
dsh-theme-switcher/
├── package.json        # dsh.bundle（patch 层）+ dsh.client（web 客户端模块）
├── cordis.patch.yml    # bundle 挂载行
├── lib/
│   ├── index.js        # Host 半：空壳插件（主题逻辑全在客户端）
│   └── client.js       # Client 半：ModuleLoader 模块（React + style 标签注入）
├── client-body.js      # 同功能动态插件版源码（历史导出，可选保留）
├── README.md
└── LICENSE
```

## License

MIT
