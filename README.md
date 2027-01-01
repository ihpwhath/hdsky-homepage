# hdsky 主页插件（本地离线版）

版本 `2.5.0`，对应 [hdsky.us.ci](https://hdsky.us.ci/) 现网 `hig-shell-v40`。

页面与所有静态资源全量打包在扩展内，打开新标签页直接本地加载，断网也能秒开；每日 4K 必应壁纸与邮箱云同步在联网时自动生效。

## v2.5.0 修复记录
- 修复 Manifest V3 CSP 拦截内联 `<script>` 导致的白屏 / 控制台报错（将主题预加载脚本拆分为外部 `theme-boot.js`）
- 修复 `manifest.json` 图标为标准 PNG（`assets/icon-128.png`），补全赞赏/联系二维码资源，移除历史遗留的 `newtab.html` / `sw2.js`
- 修复扩展环境下 4K 壁纸跨域加载触发 Canvas 污染（补充 `crossOrigin = "anonymous"`），保证液态玻璃实时折射正常
- 修复扩展内「设置 → 下载本地扩展包」链接指向线上最新版本

## 安装方式
1. 从 [https://hdsky.us.ci/](https://hdsky.us.ci/) 右上角「设置 → 下载本地扩展包 (.zip)」下载压缩包（或直接下载本仓库源码 ZIP）并解压。
2. 打开 `edge://extensions` 或 `chrome://extensions`，开启「开发人员模式」。
3. 点击「加载解压缩的扩展」，选择包含 `manifest.json` 的文件夹即可生效。
