# hdsky 主页插件（本地离线版）

版本 `2.5.2`，对应 [hdsky.us.ci](https://hdsky.us.ci/) 现网 `hig-shell-v42`。

页面与所有静态资源全量打包在扩展内，打开新标签页直接本地加载，断网也能秒开；每日 4K 必应壁纸与邮箱云同步在联网时自动生效。

## 更新记录
- **v2.5.2**：适配 Edge 垂直标签页顶部标题栏对 `edge://newtab` 的单色遮罩（SrcIn）机制，为扩展标题栏提供透明镂空版 Apple Safari 指南针图标，彻底告别白方块；同时保持工具栏、扩展菜单、扩展管理页及网页版为全彩官方 Safari 图标。
- **v2.5.1**：更换为 Apple Safari 官方液态玻璃多尺寸图标（`16/32/48/128` PNG），配置 `action` 与 `background.js`（工具栏图标全彩显示，点击即可打开新标签页）。
- **v2.5.0**：修复 Manifest V3 CSP 拦截内联脚本导致的白屏/报错（拆分为外部 `theme-boot.js`）、修复壁纸跨域 Canvas 污染与扩展内下载链接。

## 安装方式
1. 从 [https://hdsky.us.ci/](https://hdsky.us.ci/) 右上角「设置 → 下载本地扩展包 (.zip)」下载压缩包（或直接下载本仓库源码 ZIP / Releases）并解压。
2. 打开 `edge://extensions` 或 `chrome://extensions`，开启「开发人员模式」。
3. 点击「加载解压缩的扩展」，选择包含 `manifest.json` 的文件夹即可生效。
