document.addEventListener('DOMContentLoaded', () => {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw2.js').catch(() => {});
  }

  // ═══════════════════════════════════
  // DOM 引用
  // ═══════════════════════════════════
  const wallpaperDiv = document.getElementById('wallpaper');
  const clockEl = document.getElementById('clock');
  const dateEl = document.getElementById('date');
  const greetingEl = document.getElementById('greeting');
  const searchInput = document.getElementById('search-input');
  const engineToggle = document.getElementById('engine-toggle');

  const ENGINES = [
    { id: 'bing',   name: 'Bing',   url: 'https://www.bing.com/search?q=' },
    { id: 'google', name: 'Google', url: 'https://www.google.com/search?q=' },
    { id: 'baidu',  name: '百度',    url: 'https://www.baidu.com/s?wd=' }
  ];
  let currentEngine = 0; // 默认 Bing

  function setEngine(index) {
    currentEngine = index;
    localStorage.setItem('hig_search_engine', ENGINES[index].id);
    // 切换图标显示
    document.querySelectorAll('.engine-icon').forEach((icon, i) => {
      icon.style.display = i === index ? '' : 'none';
    });
    engineToggle.setAttribute('title', `搜索引擎：${ENGINES[index].name}（点击切换）`);
    // 占位符动态提示当前搜索引擎
    searchInput.placeholder = `用 ${ENGINES[index].name} 搜索，或输入网址`;
  }

  // 恢复上次选择
  (() => {
    const saved = localStorage.getItem('hig_search_engine');
    const idx = ENGINES.findIndex(e => e.id === saved);
    setEngine(idx !== -1 ? idx : 0);
  })();

  engineToggle.addEventListener('click', () => {
    setEngine((currentEngine + 1) % ENGINES.length);
  });
  
  const grid = document.getElementById('bookmark-grid');
  const modal = document.getElementById('modal');
  const showAddBtn = document.getElementById('show-add-btn');
  const cancelBtn = document.getElementById('cancel-btn');
  const saveBtn = document.getElementById('save-btn');
  const nameInput = document.getElementById('site-name');
  const urlInput = document.getElementById('site-url');
  
  const modeToggle = document.getElementById('mode-toggle');
  const iconTransparent = document.getElementById('mode-icon-transparent');
  const iconOpaque = document.getElementById('mode-icon-opaque');

  const root = document.documentElement;

  // ═══════════════════════════════════
  // HIG Toast & 优雅确认弹窗系统
  // ═══════════════════════════════════
  const toastContainer = document.getElementById('toast-container');
  function showToast(msg, type = 'info', duration = 2500) {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    let icon = '✨';
    if (type === 'success') icon = '✓';
    else if (type === 'error') icon = '✕';
    toast.innerHTML = `<span>${icon}</span><span>${msg}</span>`;
    toastContainer.appendChild(toast);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => toast.classList.add('show'));
    });
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, duration);
  }

  const confirmModal = document.getElementById('confirm-modal');
  const confirmMsgEl = document.getElementById('confirm-message');
  const confirmOkBtn = document.getElementById('confirm-ok');
  const confirmCancelBtn = document.getElementById('confirm-cancel');

  function showConfirm(msg) {
    return new Promise((resolve) => {
      if (!confirmModal || !confirmMsgEl || !confirmOkBtn || !confirmCancelBtn) {
        resolve(window.confirm(msg));
        return;
      }
      confirmMsgEl.textContent = msg;
      confirmModal.classList.remove('hidden');

      const onOk = () => {
        cleanup();
        confirmModal.classList.add('hidden');
        resolve(true);
      };
      const onCancel = () => {
        cleanup();
        confirmModal.classList.add('hidden');
        resolve(false);
      };
      const onKey = (e) => {
        if (e.key === 'Escape') onCancel();
        if (e.key === 'Enter') onOk();
      };
      function cleanup() {
        confirmOkBtn.removeEventListener('click', onOk);
        confirmCancelBtn.removeEventListener('click', onCancel);
        document.removeEventListener('keydown', onKey);
      }

      confirmOkBtn.addEventListener('click', onOk);
      confirmCancelBtn.addEventListener('click', onCancel);
      document.addEventListener('keydown', onKey);
    });
  }

  // ═══════════════════════════════════
  // 1. 时段色调系统
  // ═══════════════════════════════════
  function getTimeTint(hour) {
    const isDark = document.body.getAttribute('data-theme') === 'dark' ||
      (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches &&
       document.body.getAttribute('data-theme') !== 'light');
    if (!isDark) {
      if (hour < 5) return { tint: 'rgba(80, 90, 150, 0.10)', highlight: 'rgba(160, 170, 220, 0.40)', glow: 'rgba(100, 120, 200, 0.08)' };
      if (hour < 7) return { tint: 'rgba(140, 160, 210, 0.08)', highlight: 'rgba(200, 215, 240, 0.45)', glow: 'rgba(160, 180, 220, 0.07)' };
      if (hour < 10) return { tint: 'rgba(220, 230, 250, 0.05)', highlight: 'rgba(255, 255, 255, 0.52)', glow: 'rgba(200, 220, 255, 0.06)' };
      if (hour < 16) return { tint: 'rgba(255, 255, 255, 0.04)', highlight: 'rgba(255, 255, 255, 0.50)', glow: 'rgba(255, 255, 255, 0.06)' };
      if (hour < 18) return { tint: 'rgba(255, 235, 200, 0.07)', highlight: 'rgba(255, 250, 235, 0.55)', glow: 'rgba(255, 220, 160, 0.08)' };
      if (hour < 20) return { tint: 'rgba(255, 210, 150, 0.10)', highlight: 'rgba(255, 235, 200, 0.50)', glow: 'rgba(255, 180, 100, 0.10)' };
      return { tint: 'rgba(100, 110, 170, 0.09)', highlight: 'rgba(180, 190, 225, 0.42)', glow: 'rgba(120, 140, 210, 0.09)' };
    }
    // Dark mode tints — deeper, cooler tones
    if (hour < 5) return { tint: 'rgba(20, 25, 60, 0.25)', highlight: 'rgba(100, 110, 180, 0.20)', glow: 'rgba(40, 50, 100, 0.10)' };
    if (hour < 7) return { tint: 'rgba(40, 50, 90, 0.22)', highlight: 'rgba(130, 145, 200, 0.25)', glow: 'rgba(60, 70, 130, 0.10)' };
    if (hour < 10) return { tint: 'rgba(50, 55, 100, 0.18)', highlight: 'rgba(160, 175, 220, 0.30)', glow: 'rgba(70, 80, 150, 0.10)' };
    if (hour < 16) return { tint: 'rgba(40, 45, 80, 0.18)', highlight: 'rgba(170, 180, 220, 0.30)', glow: 'rgba(60, 70, 140, 0.10)' };
    if (hour < 18) return { tint: 'rgba(60, 45, 30, 0.18)', highlight: 'rgba(220, 180, 130, 0.28)', glow: 'rgba(120, 80, 40, 0.10)' };
    if (hour < 20) return { tint: 'rgba(70, 40, 20, 0.20)', highlight: 'rgba(210, 150, 80, 0.28)', glow: 'rgba(140, 70, 30, 0.10)' };
    return { tint: 'rgba(25, 30, 65, 0.25)', highlight: 'rgba(110, 120, 190, 0.22)', glow: 'rgba(45, 55, 110, 0.10)' };
  }

  function applyTimeTint() {
    const hour = new Date().getHours();
    const tint = getTimeTint(hour);
    root.style.setProperty('--time-tint', tint.tint);
    root.style.setProperty('--time-highlight', tint.highlight);
    root.style.setProperty('--time-glow', tint.glow);
  }
  applyTimeTint();

  // ═══════════════════════════════════
  // 1.5 Liquid Glass — Dynamic Mouse Specular Highlight
  // Maps cursor position to radial specular highlight on glass surfaces
  // ═══════════════════════════════════
  (function initLiquidGlassSpecular() {
    let rafPending = false;
    let lastX = window.innerWidth / 2, lastY = window.innerHeight / 2;

    function updateSpecular(x, y) {
      // Normalize to percentage for CSS radial-gradient
      const px = ((x / window.innerWidth) * 100).toFixed(1);
      const py = ((y / window.innerHeight) * 100).toFixed(1);
      root.style.setProperty('--mouse-x', px + '%');
      root.style.setProperty('--mouse-y', py + '%');

      // Update SVG fePointLight position for specular filter
      const lights = document.querySelectorAll('#lg-refract fePointLight');
      lights.forEach(light => {
        light.setAttribute('x', x);
        light.setAttribute('y', y);
      });
    }

    document.addEventListener('mousemove', (e) => {
      lastX = e.clientX; lastY = e.clientY;
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(() => {
          updateSpecular(lastX, lastY);
          rafPending = false;
        });
      }
    }, { passive: true });

    // Initialize with center position
    updateSpecular(window.innerWidth / 2, window.innerHeight / 2);
  })();

  // ═══════════════════════════════════
  // 2. 时钟 & 日期（精准同步到 00 秒）
  // ═══════════════════════════════════
  // 时钟格式状态（必须在使用前声明，避免 updateTime() 触发 TDZ ReferenceError）
  const CLOCK_FORMAT_KEY = 'hig_clock_format';
  let clockFormat = localStorage.getItem(CLOCK_FORMAT_KEY) || '12h'; // '12h' | '24h'

  // 顶部问候用户名（必须在使用前声明，updateTime() 渲染问候时引用）
  const USER_NAME_KEY = 'hig_user_name';
  let userName = localStorage.getItem(USER_NAME_KEY) || '';

  function updateTime() {
    const now = new Date();
    const hour24 = now.getHours();
    const hour12 = hour24 % 12 || 12;
    const ampm = hour24 < 12 ? 'AM' : 'PM';
    const h24 = String(hour24).padStart(2, '0');
    const h12 = String(hour12).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    if (clockFormat === '24h') {
      clockEl.innerHTML = `${h24}:${m}`;
    } else {
      clockEl.innerHTML = `${h12}:${m}<span class="ampm">${ampm}</span>`;
    }

    const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    const y = now.getFullYear();
    const mo = now.getMonth() + 1;
    const d = now.getDate();
    const w = weekdays[now.getDay()];
    dateEl.textContent = `${y}年${mo}月${d}日 ${w}`;

    let greet;
    if (hour24 < 5)      greet = '夜深了 🌙';
    else if (hour24 < 7)  greet = '清晨好 ☀️';
    else if (hour24 < 12) greet = '上午好 ☀️';
    else if (hour24 < 14) greet = '中午好 ☀️';
    else if (hour24 < 18) greet = '下午好 ☀️';
    else if (hour24 < 22) greet = '晚上好 🌆';
    else                  greet = '夜深了 🌙';
    greetingEl.textContent = userName ? `${greet}，${userName}` : greet;

    if (now.getMinutes() === 0) applyTimeTint();
  }

  updateTime();
  const nowForSync = new Date();
  const msToNextMinute = (60 - nowForSync.getSeconds()) * 1000 - nowForSync.getMilliseconds();
  setTimeout(() => {
    updateTime(); 
    setInterval(updateTime, 60000); 
  }, msToNextMinute);

  // ═══════════════════════════════════
  // 2b. 时钟 12/24 小时格式切换
  // ═══════════════════════════════════
  // 注：CLOCK_FORMAT_KEY / clockFormat 已在上方 updateTime() 之前声明，避免 TDZ

  // 点击时钟切换 12/24 小时制
  clockEl.style.cursor = 'pointer';
  clockEl.title = '点击切换 12/24 小时制';
  clockEl.setAttribute('role', 'button');
  clockEl.setAttribute('tabindex', '0');
  clockEl.setAttribute('aria-label', `当前${clockFormat === '12h' ? '12' : '24'}小时制，点击切换`);

  function toggleClockFormat() {
    clockFormat = clockFormat === '12h' ? '24h' : '12h';
    localStorage.setItem(CLOCK_FORMAT_KEY, clockFormat);
    clockEl.setAttribute('aria-label', `当前${clockFormat === '12h' ? '12' : '24'}小时制，点击切换`);
    updateTime();
    // 切换时给一个视觉反馈
    clockEl.style.transform = 'scale(0.92)';
    setTimeout(() => { clockEl.style.transform = ''; }, 150);
  }

  clockEl.addEventListener('click', toggleClockFormat);
  clockEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleClockFormat();
    }
  });

  // 搜索栏初始自动聚焦（新标签页打开时）
  // 微延迟确保其他初始渲染就绪，避免布局偏移
  requestAnimationFrame(() => {
    searchInput.focus();
  });

  // ═══════════════════════════════════
  // 3. 壁纸视差效果（性能节流）
  // ═══════════════════════════════════
  let parallaxActive = !(window.matchMedia && window.matchMedia('(max-width: 640px)').matches); // 手机端关视差保流畅

  // 无障碍：检测 prefers-reduced-motion，优先于用户主动关闭
  if (window.matchMedia) {
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mqReduced.matches) parallaxActive = false;
    mqReduced.addEventListener('change', (e) => {
      if (e.matches) {
        parallaxActive = false;
      } else {
        parallaxActive = true; // 系统关闭无障碍时恢复视差
      }
    });
  }

  const PARALLAX_STRENGTH = 15;
  let ticking = false;

  // passive: 标记视差监听为非阻塞，避免主线程被鼠标事件压制滚动/合成
  document.addEventListener('mousemove', (e) => {
    if (!parallaxActive || ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;  
      const y = (e.clientY / window.innerHeight - 0.5) * 2; 
      root.style.setProperty('--parallax-x', (x * PARALLAX_STRENGTH).toFixed(2));
      root.style.setProperty('--parallax-y', (y * PARALLAX_STRENGTH).toFixed(2));
      ticking = false;
    });
  }, { passive: true });

  if (window.DeviceOrientationEvent) {
    window.addEventListener('deviceorientation', (e) => {
      if (!parallaxActive || ticking) return;
      ticking = true;
      // 安全兜底：页面后台挂起时 rAF 不会触发，定时复位避免 ticking 卡死冻结视差
      const safety = setTimeout(() => { ticking = false; }, 100);
      requestAnimationFrame(() => {
        clearTimeout(safety);
        const x = Math.max(-1, Math.min(1, (e.gamma || 0) / 30));
        const y = Math.max(-1, Math.min(1, (e.beta || 0) / 30));
        root.style.setProperty('--parallax-x', (x * PARALLAX_STRENGTH).toFixed(2));
        root.style.setProperty('--parallax-y', (y * PARALLAX_STRENGTH).toFixed(2));
        ticking = false;
      });
    }, true);
  }

  // ═══════════════════════════════════
  // 4. 玻璃模式切换
  // ═══════════════════════════════════
  const GLASS_MODES = ['transparent', 'opaque'];
  const MODE_LABELS = { transparent: '通透模式', opaque: '实体模式' };
  let currentMode = localStorage.getItem('hig_glass_mode') || 'transparent';
  document.body.setAttribute('data-glass-mode', currentMode);

  function updateModeIcon() {
    if (!modeToggle) return;
    iconTransparent.style.display = currentMode === 'transparent' ? '' : 'none';
    iconOpaque.style.display = currentMode === 'opaque' ? '' : 'none';
    modeToggle.title = MODE_LABELS[currentMode];
  }
  updateModeIcon();

  if (modeToggle) modeToggle.addEventListener('click', () => {
    const idx = GLASS_MODES.indexOf(currentMode);
    currentMode = GLASS_MODES[(idx + 1) % GLASS_MODES.length];
    document.body.setAttribute('data-glass-mode', currentMode);
    localStorage.setItem('hig_glass_mode', currentMode);
    updateModeIcon();
    modeToggle.style.transform = 'scale(0.8)';
    setTimeout(() => { modeToggle.style.transform = ''; }, 150);
  });

  // ═══════════════════════════════════
  // 4b. 暗色模式切换（亮/暗/自动）
  // ═══════════════════════════════════
  const THEME_MODES = ['auto', 'light', 'dark'];
  const THEME_LABELS = { auto: '跟随系统', light: '亮色模式', dark: '暗色模式' };
  const themeToggle = document.getElementById('theme-toggle');
  const themeIconLight = document.getElementById('theme-icon-light');
  const themeIconDark = document.getElementById('theme-icon-dark');
  const themeIconAuto = document.getElementById('theme-icon-auto');

  let currentTheme = localStorage.getItem('hig_theme') || 'auto';

  function applyTheme(theme) {
    if (theme === 'auto') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', theme);
    }
    // 更新图标
    themeIconLight.style.display = theme === 'light' ? '' : 'none';
    themeIconDark.style.display = theme === 'dark' ? '' : 'none';
    themeIconAuto.style.display = theme === 'auto' ? '' : 'none';
    themeToggle.title = THEME_LABELS[theme];
  }
  applyTheme(currentTheme);

  themeToggle.addEventListener('click', (e) => {
    const idx = THEME_MODES.indexOf(currentTheme);
    currentTheme = THEME_MODES[(idx + 1) % THEME_MODES.length];
    localStorage.setItem('hig_theme', currentTheme);
    const swap = () => { applyTheme(currentTheme); applyTimeTint(); };
    // 全屏圆形扩散动画：从按钮位置扩散新主题，掩盖壁纸视差跳变
    if (document.startViewTransition) {
      const x = e.clientX, y = e.clientY;
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const vt = document.startViewTransition(swap);
      vt.ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 650, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }
        );
      }).catch(() => {});
    } else {
      swap();
    }
    themeToggle.style.transform = 'scale(0.8)';
    setTimeout(() => { themeToggle.style.transform = ''; }, 150);
  });

  // 监听系统主题变化（auto 模式下自动响应）
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (currentTheme === 'auto') applyTheme('auto');
    });
  }

  // ═══════════════════════════════════
  // 5. 搜索栏 & 快捷键
  // ═══════════════════════════════════

  // `/` 和 `Ctrl+K / Cmd+K` 快捷键：全局聚焦搜索栏
  document.addEventListener('keydown', (e) => {
    if ((e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) ||
        ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K'))) {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    }
  });

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = searchInput.value.trim();
      if (!val) return;

      const KNOWN_TLDS = /^(com|org|net|int|edu|gov|mil|io|co|ai|app|dev|me|tv|cc|xyz|info|biz|online|site|store|tech|blog|club|live|pro|fun|cloud|top|vip|work|game|wiki|email|mobile|name|tel|asia|eu|mobi|travel|xxx|shop|lol|moe|us|uk|cn|de|fr|jp|ru|br|au|ca|in|nl|es|it|kr|hk|tw|sg|my|se|no|dk|fi|pl|cz|at|ch|be|pt|ie|nz|za|mx|ar|cl|pe|ve|gr|tr|il|ph|id|th|vn|hu|ro|ua|ae|sa|lt|lv|ee|sk|si|hr|rs|ba|bg|mk|al|lu|is|ge|by|md|cy|mt|gg|je|im|sh|to|ws|fm|nu|st|la|ly|so|kh|mm|np|bd|pk|lk|mv|mn|kg|kz|tj|uz|tm|az|am|fo|gl)$/i;
      const startsWithHttp = /^https?:\/\//i.test(val);
      const hasWhitespace = /\s/.test(val);
      const hasNonAscii = /[^\x00-\x7F]/.test(val);
      const hasCnPunctuation = /[·。，、？！；：""'【】『』（）《》〈〉〔〕]/.test(val);
      const isIPv4 = /^(\d{1,3}\.){3}\d{1,3}(:\d+)?(\/[^\s]*)?$/i.test(val);
      const looksLikeDomain = /^[\w-]+(\.[\w-]+)+(:\d+)?(\/[^\s]*)?$/i.test(val);
      const tldMatch = val.match(/\.([a-z0-9-]+)(?:[:\/?]|$)/i);
      const isAsciiTld = tldMatch && /^[a-z0-9-]+$/i.test(tldMatch[1]);
      const hasRealTld = tldMatch && isAsciiTld && KNOWN_TLDS.test(tldMatch[1]);

      let url;
      if (startsWithHttp || isIPv4) {
        url = startsWithHttp ? val : 'https://' + val;
      } else if (hasWhitespace || hasNonAscii || hasCnPunctuation) {
        url = ENGINES[currentEngine].url + encodeURIComponent(val);
      } else if (looksLikeDomain && hasRealTld) {
        url = 'https://' + val;
      } else {
        url = ENGINES[currentEngine].url + encodeURIComponent(val);
      }

      window.location.href = url;
    }
  });

  // ═══════════════════════════════════
  // 6. Bing 壁纸
  // ═══════════════════════════════════
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    const wrappers = grid.querySelectorAll('.bookmark-wrapper');
    if (!wrappers.length) return;
    if (!q) {
      wrappers.forEach(w => { w.style.display = ''; });
      return;
    }
    wrappers.forEach(w => {
      const name = (w.querySelector('.bookmark-name')?.textContent || '').toLowerCase();
      const url = (w.querySelector('.bookmark-item')?.getAttribute('href') || '').toLowerCase();
      const match = name.includes(q) || url.includes(q);
      w.style.display = match ? '' : 'none';
    });
  });

  const WP_CACHE_KEY = 'cached_wallpaper_url';
  const BLUR_KEY = 'hig_wallpaper_blur';
  let wallpaperBlur = parseInt(localStorage.getItem(BLUR_KEY) || '0', 10);

  const GLASS_BLUR_KEY = 'hig_glass_blur';
  let glassBlur = parseInt(localStorage.getItem(GLASS_BLUR_KEY) || '32', 10);

  function applyGlassBlur() {
    root.style.setProperty('--glass-blur-base', glassBlur + 'px');
  }
  applyGlassBlur();

  const WP_DATE_KEY = 'hig_wallpaper_date';
  const WP_SUCCESS_KEY = 'hig_wallpaper_success';
  const WP_COPYRIGHT_KEY = 'hig_wallpaper_copyright';
  const WP_URL_KEY = 'hig_wallpaper_url';

  function applyWallpaperBlur() {
    wallpaperDiv.style.filter = wallpaperBlur > 0 ? `blur(${wallpaperBlur}px)` : '';
  }

  function applyWallpaper(url, fallbackUrl = null) {
    const img = new Image();
    const overlay = document.getElementById('wallpaper-overlay');
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      img.onload = null;
      img.onerror = null;
      img.src = '';
      if (fallbackUrl) {
        _lastWallpaperUrl = fallbackUrl;
        applyWallpaper(fallbackUrl);
      } else {
        wallpaperDiv.classList.remove('loading');
        applyFallbackGradient();
        applyWallpaperBlur();
      }
    }, 8000);

    img.onload = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try { localStorage.setItem(WP_SUCCESS_KEY, '1'); } catch {}
      if (overlay) {
        const currentBg = wallpaperDiv.style.backgroundImage;
        if (currentBg && currentBg !== 'none') {
          overlay.style.backgroundImage = currentBg;
          overlay.classList.remove('fading', 'hidden-overlay');
        }
      }

      wallpaperDiv.classList.remove('loading');
      wallpaperDiv.style.backgroundImage = `url(${url})`;
      applyWallpaperBlur();
      requestAnimationFrame(() => wallpaperDiv.classList.add('loaded'));

      if (overlay && overlay.style.backgroundImage) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            overlay.classList.add('fading');
          });
        });
        const onDone = () => {
          overlay.classList.add('hidden-overlay');
          overlay.removeEventListener('transitionend', onDone);
        };
        overlay.addEventListener('transitionend', onDone);
      }
    };
    img.onerror = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (fallbackUrl) {
        _lastWallpaperUrl = fallbackUrl;
        applyWallpaper(fallbackUrl);
        return;
      }
      wallpaperDiv.classList.remove('loading');
      applyFallbackGradient();
      applyWallpaperBlur();
    };
    img.src = url;
  }

  function displayWallpaperCredit() {
    const wallpaper_copyright = localStorage.getItem(WP_COPYRIGHT_KEY);
    if (!wallpaper_copyright) return;
    const title = wallpaper_copyright.split(' (')[0].trim().slice(0, 120);
    if (!title) return;
    const existing = document.getElementById('wallpaper-credit');
    if (!existing) return;
    existing.textContent = title;
    existing.setAttribute('aria-label', '今日壁纸：' + title);
  }

  function applyFallbackGradient() {
    const hour = new Date().getHours();
    let gradient;
    if (hour < 5)        gradient = 'linear-gradient(160deg, #0f0c29 0%, #1a1a40 25%, #302b63 55%, #24243e 80%, #0f0c29 100%)';
    else if (hour < 7)   gradient = 'linear-gradient(150deg, #1a1a3e 0%, #4a3f6b 20%, #8b6f8b 45%, #b894a8 70%, #d4a5b9 100%)';
    else if (hour < 10)  gradient = 'linear-gradient(170deg, #89a7c7 0%, #b8cfe0 20%, #d4e4f0 50%, #e8f0f8 75%, #f5f9fc 100%)';
    else if (hour < 16)  gradient = 'linear-gradient(175deg, #d4e0ec 0%, #e8eef5 25%, #f2f6fa 50%, #eef3f8 75%, #dce6f0 100%)';
    else if (hour < 18)  gradient = 'linear-gradient(155deg, #e8c898 0%, #f0dbb8 20%, #f8ecd0 50%, #faf0dc 75%, #f5e8cc 100%)';
    else if (hour < 20)  gradient = 'linear-gradient(140deg, #c08050 0%, #d49868 25%, #e0b078 50%, #dda870 75%, #c89060 100%)';
    else                 gradient = 'linear-gradient(145deg, #0f0c29 0%, #1e1e45 30%, #2a2a55 55%, #1a1a3e 80%, #0f0c29 100%)';
    wallpaperDiv.classList.remove('loading');
    wallpaperDiv.style.backgroundImage = gradient;
    const overlay = document.getElementById('wallpaper-overlay');
    if (overlay) {
      overlay.style.backgroundImage = gradient;
      overlay.classList.remove('fading', 'hidden-overlay');
    }
    requestAnimationFrame(() => wallpaperDiv.classList.add('loaded'));
    displayWallpaperCredit();
  }

  let _wallpaperFetching = false;
  let _lastWallpaperUrl = null;

  function todayKey() { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }

  async function fetchWallpaper() {
    if (_wallpaperFetching) return;
    _wallpaperFetching = true;

    const today = todayKey();
    const lastDate = localStorage.getItem(WP_DATE_KEY);
    const lastSuccess = localStorage.getItem(WP_SUCCESS_KEY) === '1';

    if (lastDate === today && lastSuccess) {
      try {
        const cache = await caches.open('hig-wallpaper-v1');
        const cached = await cache.match(WP_CACHE_KEY);
        if (cached) {
          const savedUrl = localStorage.getItem(WP_URL_KEY);
          if (cached.type !== 'opaque') {
            const blob = await cached.blob();
            if (blob.size <= 30000 || blob.type === 'image/x-icon') { try { await cache.delete(WP_CACHE_KEY); } catch {} }
            if (blob.size > 30000 && blob.type !== 'image/x-icon') {
              _lastWallpaperUrl = null;
              applyWallpaper(URL.createObjectURL(blob));
              displayWallpaperCredit();
              _wallpaperFetching = false;
              return;
            }
          } else if (savedUrl) {
            _lastWallpaperUrl = savedUrl;
            applyWallpaper('/proxy/img?u=' + encodeURIComponent(savedUrl));
            displayWallpaperCredit();
            _wallpaperFetching = false;
            return;
          }
        }
      } catch { /* fall through */ }
    }

    if (!wallpaperDiv.classList.contains('loaded')) {
      applyFallbackGradient();
    }

    try {
      try {
        const cache = await caches.open('hig-wallpaper-v1');
        const cached = await cache.match(WP_CACHE_KEY);
        if (cached) {
          const savedUrl = localStorage.getItem(WP_URL_KEY);
          if (cached.type !== 'opaque') {
            const blob = await cached.blob();
            if (blob.size <= 30000 || blob.type === 'image/x-icon') { try { await cache.delete(WP_CACHE_KEY); } catch {} }
            if (blob.size > 30000 && blob.type !== 'image/x-icon') {
              applyWallpaper(URL.createObjectURL(blob));
              displayWallpaperCredit();
              if (lastDate === today && lastSuccess) { _wallpaperFetching = false; return; }
            }
          } else if (savedUrl) {
            applyWallpaper('/proxy/img?u=' + encodeURIComponent(savedUrl));
            displayWallpaperCredit();
            if (lastDate === today && lastSuccess) { _wallpaperFetching = false; return; }
          }
        }
      } catch { /* Cache API 不可用 */ }

      const resp = await fetch('/proxy/bing', { cache: 'no-store' });
      if (resp.ok) {
        const data = await resp.json();
        if (data?.images?.[0]) {
          let rawUrl = 'https://www.bing.com' + data.images[0].url;
          if (window.matchMedia && window.matchMedia('(max-width: 640px)').matches) rawUrl = rawUrl.replace(/_1920x1080|_UHD/g, '_1280x720'); // 手机壁纸降分辨率
          const fallbackUrl = '/proxy/img?u=' + encodeURIComponent(rawUrl);
          if (data.images[0].copyright) {
            localStorage.setItem(WP_COPYRIGHT_KEY, data.images[0].copyright);
          }
          localStorage.setItem(WP_URL_KEY, rawUrl);
          _lastWallpaperUrl = rawUrl;
          applyWallpaper(fallbackUrl); // 同源代理壁纸，官方玻璃引擎可采样
          displayWallpaperCredit();
          localStorage.setItem(WP_DATE_KEY, today);
          _wallpaperFetching = false;
          return;
        }
      }
      localStorage.setItem(WP_DATE_KEY, today);
      localStorage.setItem(WP_SUCCESS_KEY, '0');
    } catch {
      localStorage.setItem(WP_DATE_KEY, today);
      localStorage.setItem(WP_SUCCESS_KEY, '0');
    } finally {
      _wallpaperFetching = false;
    }
  }

  function tryFetchWallpaperLater() {
    const schedule = window.requestIdleCallback || ((fn) => setTimeout(fn, 300));
    schedule(() => fetchWallpaper(), { timeout: 500 });
  }

  applyFallbackGradient();
  tryFetchWallpaperLater();

  let _connectivityCached = null;
  let _connectivityLastCheck = 0;
  const CONNECTIVITY_TTL = 60_000;
  const CONNECTIVITY_ENDPOINTS = [
    'https://www.baidu.com/favicon.ico',
    'https://cn.bing.com/favicon.ico'
  ];

  async function checkRealConnectivity() {
    const now = Date.now();
    if (_connectivityCached !== null && (now - _connectivityLastCheck) < CONNECTIVITY_TTL) {
      return _connectivityCached;
    }
    for (const endpoint of CONNECTIVITY_ENDPOINTS) {
      try {
        const ctrl = new AbortController();
        const tid = setTimeout(() => ctrl.abort(), 3000);
        const resp = await fetch(`/proxy/ping?u=${encodeURIComponent(endpoint)}`, {
          method: 'GET',
          cache: 'no-store',
          signal: ctrl.signal
        });
        clearTimeout(tid);
        if (resp.ok) {
          _connectivityCached = true;
          _connectivityLastCheck = now;
          return true;
        }
      } catch { /* 试下一个 */ }
    }
    _connectivityCached = false;
    _connectivityLastCheck = now;
    return false;
  }

  function ensureOfflineBadge() {
    let badge = document.getElementById('offline-badge');
    if (!badge) {
      badge = document.createElement('div');
      badge.id = 'offline-badge';
      Object.assign(badge.style, {
        position: 'fixed', top: '12px', left: '50%', transform: 'translateX(-50%)',
        zIndex: '9999', padding: '6px 14px', borderRadius: '999px',
        fontSize: '12px', fontWeight: '600', color: '#fff',
        background: 'rgba(120,120,140,0.55)', backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)', pointerEvents: 'none',
        boxShadow: '0 2px 10px rgba(0,0,0,0.18)'
      });
      document.body.appendChild(badge);
    }
    badge.textContent = '离线模式 · 展示缓存壁纸与书签';
  }
  function removeOfflineBadge() {
    const badge = document.getElementById('offline-badge');
    if (badge) badge.remove();
  }

  let _networkStateApplied = false;
  async function applyNetworkState() {
    if (!navigator.onLine) {
      document.body.classList.add('offline');
      ensureOfflineBadge();
      _networkStateApplied = true;
      return;
    }
    const online = await checkRealConnectivity();
    document.body.classList.toggle('offline', !online);
    if (online) {
      removeOfflineBadge();
      if (_networkStateApplied) {
        _networkStateApplied = false;
        fetchWallpaper();
      }
    } else {
      ensureOfflineBadge();
      _networkStateApplied = true;
    }
  }
  window.addEventListener('offline', () => applyNetworkState());
  window.addEventListener('online', () => applyNetworkState());
  setTimeout(() => applyNetworkState(), 500);

  // ═══════════════════════════════════
  // 7. 书签渲染
  // ═══════════════════════════════════
  const STORAGE_KEY = 'hig_newtab_bookmarks';
  const FAVICON_CACHE_KEY = 'hig_favicon_cache_v3';

  function pushBookmarksToSW() {}
  function pullBookmarksFromSW(callback) {
    if (typeof callback === 'function') callback(null);
  }
  const FAVICON_CACHE_TTL = 7 * 24 * 60 * 60 * 1000;

  function getFaviconCache() {
    try { return JSON.parse(localStorage.getItem(FAVICON_CACHE_KEY)) || {}; }
    catch { return {}; }
  }

  function setFaviconCache(domain, dataUrl) {
    try {
      const cache = getFaviconCache();
      cache[domain] = { dataUrl, ts: Date.now() };
      localStorage.setItem(FAVICON_CACHE_KEY, JSON.stringify(cache));
    } catch { /* localStorage 满 */ }
  }

  function _makeLetterIcon(domain, initial) {
    const hue = [...domain].reduce((h, c) => h + c.charCodeAt(0), 0) % 360;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
      <rect width="64" height="64" fill="hsl(${hue},62%,50%)"/>
      <text x="32" y="42" text-anchor="middle" font-size="28" font-weight="600"
        font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif"
        fill="#ffffff">${initial.toUpperCase()}</text>
    </svg>`;
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }

  function getFaviconImg(domain) {
    const cache = getFaviconCache();
    const entry = cache[domain];
    const now = Date.now();
    if (entry && entry.dataUrl && (now - entry.ts < FAVICON_CACHE_TTL)) {
      const isLetter = entry.dataUrl.startsWith('data:image/svg+xml,');
      return `<img src="${entry.dataUrl}" alt=""${isLetter ? ' class="letter-icon"' : ''}>`;
    }

    const initial = domain.replace(/^www\./, '')[0] || '?';
    const fallbackSvg = _makeLetterIcon(domain, initial);

    const isOwnService = /(?:^|\.)(us\.ci|lihaodong\.dpdns\.org)$/i.test(domain);
    const sources = isOwnService
      ? [
          `https://${domain}/favicon.svg`,
          `https://${domain}/favicon.ico`,
          `https://icons.duckduckgo.com/ip3/${domain}.ico`,
          `https://www.google.com/s2/favicons?sz=128&domain_url=${domain}`
        ]
      : [
          `https://icons.duckduckgo.com/ip3/${domain}.ico`,
          `https://www.google.com/s2/favicons?sz=128&domain_url=${domain}`,
          `https://${domain}/favicon.svg`,
          `https://${domain}/favicon.ico`
        ];

    (async () => {
      for (const iconUrl of sources) {
        try {
          const loaded = await new Promise((resolve) => {
            const testImg = new Image();
            testImg.onload = () => resolve(true);
            testImg.onerror = () => resolve(false);
            testImg.src = iconUrl;
            setTimeout(() => resolve(false), 4000);
          });
          if (loaded) {
            const existingImg = grid.querySelector(`img.favicon-domain[data-domain="${domain}"]`);
            if (existingImg) {
              existingImg.src = iconUrl;
              existingImg.classList.remove('letter-icon');
            }
            const canvas = document.createElement('canvas');
            canvas.width = 128;
            canvas.height = 128;
            const ctx = canvas.getContext('2d');
            const img = new Image();
            img.crossOrigin = 'anonymous';
            await new Promise((resolve, reject) => {
              img.onload = () => {
                ctx.drawImage(img, 0, 0, 128, 128);
                resolve();
              };
              img.onerror = reject;
              img.src = iconUrl;
              setTimeout(reject, 4000);
            });
            try {
              const dataUrl = canvas.toDataURL('image/png');
              setFaviconCache(domain, dataUrl);
              if (existingImg) existingImg.src = dataUrl;
            } catch { /* canvas 跨域失败 */ }
            return;
          }
        } catch { /* 试下一个源 */ }
      }
      try {
        setFaviconCache(domain, fallbackSvg);
      } catch { /* localStorage 满 */ }
    })();

    return `<img src="${fallbackSvg}" alt="" class="favicon-domain letter-icon" data-domain="${domain}">`;
  }

  function getBookmarks() { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  function saveBookmarks(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      showToast('存储空间已满，请清理部分书签', 'error');
    }
  }

  const PRESET_BOOKMARKS = [
    { name: 'Bing 搜索',  url: 'https://www.bing.com' },
    { name: 'Google',     url: 'https://www.google.com' },
    { name: 'GitHub',     url: 'https://github.com' },
    { name: '知乎',        url: 'https://www.zhihu.com' },
    { name: 'Bilibili',   url: 'https://www.bilibili.com' },
    { name: '微博',        url: 'https://weibo.com' }
  ];

  function addPresetBookmarks() {
    const existing = getBookmarks();
    const existingUrls = new Set(existing.map(bm => bm.url));
    const newOnes = PRESET_BOOKMARKS.filter(bm => !existingUrls.has(bm.url));
    if (newOnes.length === 0) { showToast('示例书签已存在', 'info'); return; }
    saveBookmarks([...existing, ...newOnes]);
    pushBookmarksToSW(getBookmarks());
    renderBookmarks();
    showToast(`成功添加 ${newOnes.length} 个示例书签`, 'success');
  }

  function renderBookmarks() {
    const bookmarks = getBookmarks();
    grid.innerHTML = '';

    if (bookmarks.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'grid-empty';
      empty.innerHTML = `
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
        </svg>
        <span class="empty-title">还没有书签</span>
        <span class="empty-desc">点击上方「+」添加，或点击右上角 ☁ 从云端恢复</span>
        <div class="empty-actions">
          <button class="preset-btn">添加示例书签</button>
        </div>
      `;
      empty.querySelector('.preset-btn').addEventListener('click', addPresetBookmarks);
      grid.appendChild(empty);
      return;
    }

    grid.setAttribute('role', 'list');
    grid.setAttribute('aria-label', '书签列表');

    const groupMap = {};
    const UNGROUPED = '\x00UNGROUPED\x00';
    bookmarks.forEach((bm, idx) => {
      const key = bm.group ? bm.group : UNGROUPED;
      if (!groupMap[key]) groupMap[key] = [];
      groupMap[key].push({ bm, idx });
    });

    const sortedKeys = Object.keys(groupMap).sort((a, b) => {
      if (a === UNGROUPED) return -1;
      if (b === UNGROUPED) return 1;
      return a.localeCompare(b);
    });

    const fragment = document.createDocumentFragment();

    sortedKeys.forEach(key => {
      const groupName = key === UNGROUPED ? '' : key;
      const displayName = groupName || '默认';
      const items = groupMap[key];

      const card = document.createElement('section');
      card.className = 'bookmark-group-card';

      const itemsGrid = document.createElement('div');
      itemsGrid.className = 'bookmark-group-items';

      const header = document.createElement('div');
      header.className = 'bookmark-group-header';
      header.dataset.collapsed = 'false';
      header.setAttribute('role', 'button');
      header.setAttribute('tabindex', '0');
      header.setAttribute('aria-expanded', 'true');
      header.setAttribute('aria-label', `分组：${displayName}，${items.length} 个书签`);
      header.innerHTML = `
        <span class="group-toggle">▼</span>
        <span class="group-name">${displayName} · ${items.length}</span>
      `;
      header.addEventListener('click', () => {
        const collapsed = header.dataset.collapsed === 'true';
        header.dataset.collapsed = String(!collapsed);
        header.setAttribute('aria-expanded', String(!collapsed));
        header.querySelector('.group-toggle').textContent = collapsed ? '▼' : '▶';
        itemsGrid.style.display = collapsed ? '' : 'none';
      });
      header.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          header.click();
        }
      });
      card.appendChild(header);

      items.forEach(({ bm, idx }) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'bookmark-wrapper';
        wrapper.setAttribute('role', 'listitem');
        wrapper.draggable = true;
        wrapper.dataset.dragIndex = idx;
        wrapper.dataset.group = key;

        const a = document.createElement('a');
        a.className = 'bookmark-item';
        a.href = bm.url;
        a.setAttribute('aria-label', bm.name);

        let domain = '';
        try { domain = new URL(bm.url).hostname; } catch { domain = bm.url; }

        a.innerHTML = `
          <div class="bookmark-icon">${getFaviconImg(domain)}</div>
          <div class="bookmark-name">${bm.name}</div>
        `;

        const del = document.createElement('button');
        del.className = 'bookmark-delete';
        del.innerHTML = '×';
        del.title = '删除';
        del.setAttribute('aria-label', `删除书签：${bm.name}`);
        del.dataset.index = idx;

        const editBtn = document.createElement('button');
        editBtn.className = 'bookmark-edit';
        editBtn.innerHTML = '✎';
        editBtn.title = '编辑';
        editBtn.setAttribute('aria-label', `编辑书签：${bm.name}`);
        editBtn.dataset.index = idx;

        const newtabBtn = document.createElement('button');
        newtabBtn.className = 'bookmark-newtab';
        newtabBtn.innerHTML = '↗';
        newtabBtn.title = '新标签页打开';
        newtabBtn.setAttribute('aria-label', `在新标签页打开：${bm.name}`);
        newtabBtn.dataset.index = idx;

        wrapper.appendChild(a);
        wrapper.appendChild(del);
        wrapper.appendChild(editBtn);
        wrapper.appendChild(newtabBtn);
        itemsGrid.appendChild(wrapper);
      });
      card.appendChild(itemsGrid);
      fragment.appendChild(card);
    });
    grid.appendChild(fragment);
  }

  if (!localStorage.getItem(STORAGE_KEY)) {
    pullBookmarksFromSW((resp) => {
      const swBookmarks = resp?.ok ? resp.bookmarks : resp;
      if (Array.isArray(swBookmarks) && swBookmarks.length > 0) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(swBookmarks));
        renderBookmarks();
      }
    });
  }
  renderBookmarks();

  // ═══════════════════════════════════
  // 8. 书签交互
  // ═══════════════════════════════════
  grid.addEventListener('contextmenu', (e) => {
    const wrapper = e.target.closest('.bookmark-wrapper');
    if (wrapper) {
      e.preventDefault();
      document.querySelectorAll('.bookmark-delete.visible, .bookmark-edit.visible, .bookmark-newtab.visible').forEach(b => b.classList.remove('visible'));
      wrapper.querySelector('.bookmark-delete').classList.add('visible');
      wrapper.querySelector('.bookmark-edit').classList.add('visible');
      wrapper.querySelector('.bookmark-newtab').classList.add('visible');
    }
  });

  grid.addEventListener('click', (e) => {
    const delBtn = e.target.closest('.bookmark-delete');
    if (delBtn) {
      e.preventDefault();
      e.stopPropagation();
      const index = parseInt(delBtn.dataset.index, 10);
      const list = getBookmarks();
      list.splice(index, 1);
      saveBookmarks(list);
      pushBookmarksToSW(list);
      renderBookmarks();
      autoSync();
      return;
    }

    const editBtn = e.target.closest('.bookmark-edit');
    if (editBtn) {
      e.preventDefault();
      e.stopPropagation();
      const index = parseInt(editBtn.dataset.index, 10);
      const list = getBookmarks();
      const bm = list[index];
      if (!bm) return;
      document.getElementById('edit-name').value = bm.name;
      document.getElementById('edit-url').value = bm.url;
      (document.getElementById('edit-group') || {value:''}).value = bm.group || '';
      document.getElementById('edit-index').value = index;
      editModal.classList.remove('hidden');
      setTimeout(() => document.getElementById('edit-name').focus(), 100);
    }

    const newtabBtn = e.target.closest('.bookmark-newtab');
    if (newtabBtn) {
      e.preventDefault();
      e.stopPropagation();
      const index = parseInt(newtabBtn.dataset.index, 10);
      const list = getBookmarks();
      const bm = list[index];
      if (bm) window.open(bm.url, '_blank');
    }
  });

  // ═══════════════════════════════════
  // 9. 添加书签弹窗
  // ═══════════════════════════════════
  function closeBookmarkModal() {
    modal.classList.add('hidden');
  }

  const pasteUrlBtn = document.createElement('button');
  pasteUrlBtn.className = 'paste-url-btn glass-panel';
  pasteUrlBtn.title = '粘贴网址';
  pasteUrlBtn.setAttribute('aria-label', '粘贴网址');
  pasteUrlBtn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>📋 粘贴';
  pasteUrlBtn.addEventListener('click', async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) urlInput.value = text.trim();
    } catch { /* clipboard denied */ }
  });
  urlInput.parentNode.insertBefore(pasteUrlBtn, urlInput.nextSibling);

  showAddBtn.addEventListener('click', () => {
    nameInput.value = '';
    urlInput.value = '';
    const groupInput = document.getElementById('site-group');
    if (groupInput) groupInput.value = '';
    modal.classList.remove('hidden');
    navigator.clipboard.readText().then(text => {
      if (text && text.trim() && !urlInput.value) urlInput.value = text.trim();
    }).catch(() => {});
    setTimeout(() => nameInput.focus(), 60);
  });

  cancelBtn.addEventListener('click', closeBookmarkModal);

  saveBtn.addEventListener('click', () => {
    let url = urlInput.value.trim();
    const name = nameInput.value.trim();
    const group = (document.getElementById('site-group') || {value:''}).value.trim() || '';
    if (!name || !url) { showToast('请填写书签名称与网址', 'error'); return; }
    if (!url.startsWith('http')) url = 'https://' + url;

    const list = getBookmarks();
    list.push({ name, url, group });
    saveBookmarks(list);
    pushBookmarksToSW(list);
    renderBookmarks();
    closeBookmarkModal();
    showToast(`已添加「${name}」`, 'success');
    autoSync();
  });

  [nameInput, urlInput].forEach(el => {
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter') saveBtn.click(); });
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeBookmarkModal();
  });

  // ═══════════════════════════════════
  // 9b. 编辑书签弹窗
  // ═══════════════════════════════════
  const editModal = document.getElementById('edit-modal');
  const editNameInput = document.getElementById('edit-name');
  const editUrlInput = document.getElementById('edit-url');
  const editIndexInput = document.getElementById('edit-index');
  const editCancelBtn = document.getElementById('edit-cancel-btn');
  const editSaveBtn = document.getElementById('edit-save-btn');

  function closeEditModal() {
    editModal.classList.add('hidden');
    editNameInput.value = '';
    editUrlInput.value = '';
    (document.getElementById('edit-group') || {value:''}).value = '';
    editIndexInput.value = '-1';
  }

  editCancelBtn.addEventListener('click', closeEditModal);

  editSaveBtn.addEventListener('click', () => {
    const index = parseInt(editIndexInput.value, 10);
    if (index < 0) return;
    let url = editUrlInput.value.trim();
    const name = editNameInput.value.trim();
    const group = (document.getElementById('edit-group') || {value:''}).value.trim() || '';
    if (!name || !url) { showToast('请填写书签名称与网址', 'error'); return; }
    if (!url.startsWith('http')) url = 'https://' + url;

    const list = getBookmarks();
    if (!list[index]) { closeEditModal(); return; }
    list[index] = { name, url, group };
    saveBookmarks(list);
    pushBookmarksToSW(list);
    renderBookmarks();
    showToast(`已更新「${name}」`, 'success');
    autoSync();
    closeEditModal();
  });

  [editNameInput, editUrlInput].forEach(el => {
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter') editSaveBtn.click(); });
  });

  editModal.addEventListener('click', (e) => {
    if (e.target === editModal) closeEditModal();
  });

  // ═══════════════════════════════════
  // 8b. 书签拖拽排序
  // ═══════════════════════════════════
  let dragSourceIndex = null;

  grid.addEventListener('dragstart', (e) => {
    const wrapper = e.target.closest('.bookmark-wrapper');
    if (!wrapper) return;
    if (wrapper.querySelector('.bookmark-delete.visible')) {
      e.preventDefault();
      return;
    }
    dragSourceIndex = parseInt(wrapper.dataset.dragIndex, 10);
    wrapper.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', dragSourceIndex);
    requestAnimationFrame(() => wrapper.style.opacity = '0.4');
  });

  grid.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    const wrapper = e.target.closest('.bookmark-wrapper');
    if (wrapper && wrapper.offsetParent === null) return;
    grid.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));
    if (wrapper && !wrapper.classList.contains('dragging')) {
      wrapper.classList.add('drag-over');
    }
  });

  grid.addEventListener('dragleave', (e) => {
    const wrapper = e.target.closest('.bookmark-wrapper');
    if (wrapper) wrapper.classList.remove('drag-over');
  });

  grid.addEventListener('drop', (e) => {
    e.preventDefault();
    grid.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));
    const wrapper = e.target.closest('.bookmark-wrapper');
    if (!wrapper || dragSourceIndex === null) return;
    const targetIndex = parseInt(wrapper.dataset.dragIndex, 10);
    if (dragSourceIndex === targetIndex) return;

    const list = getBookmarks();
    const [moved] = list.splice(dragSourceIndex, 1);
    list.splice(targetIndex, 0, moved);
    saveBookmarks(list);
    pushBookmarksToSW(list);
    renderBookmarks();
    autoSync();
  });

  grid.addEventListener('dragend', (e) => {
    dragSourceIndex = null;
    grid.querySelectorAll('.dragging').forEach(el => {
      el.classList.remove('dragging');
      el.style.opacity = '';
    });
    grid.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.bookmark-delete') && !e.target.closest('.bookmark-edit') && !e.target.closest('.bookmark-newtab')) {
      document.querySelectorAll('.bookmark-delete.visible, .bookmark-edit.visible, .bookmark-newtab.visible').forEach(b => b.classList.remove('visible'));
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!modal.classList.contains('hidden')) closeBookmarkModal();
      if (!editModal.classList.contains('hidden')) closeEditModal();
      document.querySelectorAll('.bookmark-delete.visible, .bookmark-edit.visible, .bookmark-newtab.visible').forEach(b => b.classList.remove('visible'));
    }

    if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
      e.preventDefault();
      if (modal.classList.contains('hidden') && editModal.classList.contains('hidden')) {
        showAddBtn.click();
      }
    }
  });

  // ═══════════════════════════════════
  // 10. 跨标签页状态同步
  // ═══════════════════════════════════
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) renderBookmarks();
  });

  // ═══════════════════════════════════
  // 11. 打赏弹窗（纯粹的赞赏与联系）
  // ═══════════════════════════════════
  const donateTrigger = document.getElementById('donate-trigger');
  const donateModal = document.getElementById('donate-modal');
  const donateClose = document.getElementById('donate-close');

  // ── 标签页与 QR 码处理 ──
  const tabDonateBtn = document.getElementById('tab-donate-btn');
  const tabContactBtn = document.getElementById('tab-contact-btn');
  const donateSection = document.getElementById('donate-section');
  const contactSection = document.getElementById('contact-section');

  if (tabDonateBtn && tabContactBtn) {
    tabDonateBtn.addEventListener('click', () => {
      tabDonateBtn.classList.add('active');
      tabContactBtn.classList.remove('active');
      if (donateSection) donateSection.style.display = 'block';
      if (contactSection) contactSection.style.display = 'none';
    });
    tabContactBtn.addEventListener('click', () => {
      tabContactBtn.classList.add('active');
      tabDonateBtn.classList.remove('active');
      if (contactSection) contactSection.style.display = 'block';
      if (donateSection) donateSection.style.display = 'none';
    });
  }

  // 图片加载失败时平滑显示 Fallback 提示（避免 CSP 内联 handler）
  function setupQrFallback(imgId, fallbackId) {
    const img = document.getElementById(imgId);
    const fallback = document.getElementById(fallbackId);
    if (!img || !fallback) return;
    img.addEventListener('error', () => {
      img.style.display = 'none';
      fallback.style.display = 'flex';
    });
    img.addEventListener('load', () => {
      img.style.display = 'block';
      fallback.style.display = 'none';
    });
  }
  setupQrFallback('donate-qr-img', 'donate-qr-fallback');
  setupQrFallback('contact-qr-img', 'contact-qr-fallback');

  function openDonate() {
    donateModal.classList.remove('hidden');
  }

  function closeDonate() {
    donateModal.classList.add('hidden');
  }

  donateTrigger.addEventListener('click', openDonate);
  donateClose.addEventListener('click', closeDonate);
  donateModal.addEventListener('click', (e) => {
    if (e.target === donateModal) closeDonate();
  });

  // ═══════════════════════════════════
  // 12. 设置面板系统 (独立设置项 + 本地导入导出)
  // ═══════════════════════════════════
  const settingsModal = document.getElementById('settings-modal');
  const settingsTrigger = document.getElementById('settings-trigger');
  const settingsClose = document.getElementById('settings-close');
  const usernameInput = document.getElementById('username-input');
  const glassBlurRange = document.getElementById('glass-blur-range');
  const glassBlurVal = document.getElementById('glass-blur-value');
  const wpBlurRange = document.getElementById('blur-range');
  const wpBlurVal = document.getElementById('blur-value');
  const exportBookmarksBtn = document.getElementById('export-bookmarks-btn');
  const importBookmarksInput = document.getElementById('import-bookmarks-input');

  function openSettings() {
    if (!settingsModal) return;
    if (usernameInput) usernameInput.value = userName || '';
    if (glassBlurRange && glassBlurVal) {
      glassBlurRange.value = glassBlur;
      glassBlurVal.textContent = glassBlur === 0 ? '关闭' : glassBlur + 'px';
    }
    if (wpBlurRange && wpBlurVal) {
      wpBlurRange.value = wallpaperBlur;
      wpBlurVal.textContent = wallpaperBlur === 0 ? '清晰' : wallpaperBlur + 'px';
    }
    settingsModal.classList.remove('hidden');
  }

  function closeSettings() {
    if (settingsModal) settingsModal.classList.add('hidden');
  }

  if (settingsTrigger) settingsTrigger.addEventListener('click', openSettings);
  if (settingsClose) settingsClose.addEventListener('click', closeSettings);
  if (settingsModal) {
    settingsModal.addEventListener('click', (e) => {
      if (e.target === settingsModal) closeSettings();
    });
  }

  if (usernameInput) {
    usernameInput.addEventListener('input', (e) => {
      userName = e.target.value.trim();
      localStorage.setItem(USER_NAME_KEY, userName);
      updateTime();
    });
  }

  if (glassBlurRange && glassBlurVal) {
    glassBlurRange.addEventListener('input', (e) => {
      glassBlur = parseInt(e.target.value, 10);
      localStorage.setItem(GLASS_BLUR_KEY, glassBlur);
      applyGlassBlur();
      glassBlurVal.textContent = glassBlur === 0 ? '关闭' : glassBlur + 'px';
    });
  }

  if (wpBlurRange && wpBlurVal) {
    wpBlurRange.addEventListener('input', (e) => {
      wallpaperBlur = parseInt(e.target.value, 10);
      localStorage.setItem(BLUR_KEY, wallpaperBlur);
      applyWallpaperBlur();
      wpBlurVal.textContent = wallpaperBlur === 0 ? '清晰' : wallpaperBlur + 'px';
    });
  }

  // 书签导出为本地 JSON 文件
  if (exportBookmarksBtn) {
    exportBookmarksBtn.addEventListener('click', () => {
      const bookmarks = getBookmarks();
      if (!bookmarks || bookmarks.length === 0) {
        showToast('暂无书签可导出', 'info');
        return;
      }
      const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(bookmarks, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute('href', dataStr);
      downloadAnchor.setAttribute('download', `hig_bookmarks_backup_${new Date().toISOString().slice(0, 10)}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      showToast(`已导出 ${bookmarks.length} 个书签`, 'success');
    });
  }

  // 从本地 JSON 导入书签
  if (importBookmarksInput) {
    importBookmarksInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async (evt) => {
        try {
          const list = JSON.parse(evt.target.result);
          if (Array.isArray(list) && list.length > 0) {
            const confirmed = await showConfirm(`读取到 ${list.length} 个书签，是否导入并覆盖当前书签列表？`);
            if (confirmed) {
              saveBookmarks(list);
              pushBookmarksToSW(list);
              renderBookmarks();
              showToast(`成功导入 ${list.length} 个书签`, 'success');
              autoSync();
            }
          } else {
            showToast('JSON 文件中没有有效书签数组', 'error');
          }
        } catch {
          showToast('无法解析 JSON 文件', 'error');
        }
        importBookmarksInput.value = '';
      };
      reader.readAsText(file);
    });
  }

  // ═══════════════════════════════════
  // 13. 快捷键提示面板
  // ═══════════════════════════════════
  const shortcutsModal = document.getElementById('shortcuts-modal');
  const shortcutsTrigger = document.getElementById('shortcuts-trigger');
  const shortcutsClose = document.getElementById('shortcuts-close');

  function openShortcuts() {
    const list = document.getElementById('shortcuts-list');
    if (list && !list.hasChildNodes()) {
      const shortcuts = [
        { key: '/', desc: '快速聚焦搜索栏' },
        { key: 'Ctrl+K', desc: '全局聚焦并选中搜索框' },
        { key: 'Ctrl+B', desc: '快速新建书签' },
        { key: '?', desc: '显示/隐藏快捷键说明' },
        { key: 'Esc', desc: '关闭当前浮窗 / 取消' },
        { key: 'Enter', desc: '确认 / 执行搜索' }
      ];
      list.innerHTML = shortcuts.map(s =>
        `<div class="shortcut-item"><kbd>${s.key}</kbd><span>${s.desc}</span></div>`
      ).join('');
    }
    shortcutsModal.classList.remove('hidden');
  }

  function closeShortcuts() {
    shortcutsModal.classList.add('hidden');
  }

  if (shortcutsTrigger) shortcutsTrigger.addEventListener('click', openShortcuts);
  if (shortcutsClose) shortcutsClose.addEventListener('click', closeShortcuts);
  if (shortcutsModal) {
    shortcutsModal.addEventListener('click', (e) => {
      if (e.target === shortcutsModal) closeShortcuts();
    });
  }

  // 全局 Escape 与问号键
  document.addEventListener('keydown', (e) => {
    if (e.key === '?' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) {
      e.preventDefault();
      if (shortcutsModal.classList.contains('hidden')) {
        openShortcuts();
      } else {
        closeShortcuts();
      }
    }
    if (e.key === 'Escape') {
      if (!shortcutsModal.classList.contains('hidden')) closeShortcuts();
      if (settingsModal && !settingsModal.classList.contains('hidden')) closeSettings();
      if (!donateModal.classList.contains('hidden')) closeDonate();
      if (confirmModal && !confirmModal.classList.contains('hidden')) confirmModal.classList.add('hidden');
    }
  });

  // ═══════════════════════════════════
  // ☁ 云端同步
  // ═══════════════════════════════════
  const SYNC_API = 'https://sync.hdsky.us.ci';
  const SYNC_TOKEN_KEY = 'hig_sync_token';
  const SYNC_USER_KEY = 'hig_sync_user';
  const syncTrigger = document.getElementById('sync-trigger');
  const syncModal = document.getElementById('sync-modal');
  const syncClose = document.getElementById('sync-close');
  const syncForm = document.getElementById('sync-form');
  const syncLogged = document.getElementById('sync-logged');
  const syncUsername = document.getElementById('sync-username');
  const syncUserInput = document.getElementById('sync-user-input');
  const syncPassInput = document.getElementById('sync-pass-input');
  const syncRegisterBtn = document.getElementById('sync-register-btn');
  const syncUploadBtn = document.getElementById('sync-upload-btn');
  const syncDownloadBtn = document.getElementById('sync-download-btn');
  const syncResetBtn = document.getElementById('sync-reset-btn');
  function getToken(){return localStorage.getItem(SYNC_TOKEN_KEY);}
  function refreshSyncUI(){
    const u=localStorage.getItem(SYNC_USER_KEY);
    if(getToken()&&u){syncLogged.style.display='';syncForm.style.display='none';syncUsername.textContent=u;}
    else{syncLogged.style.display='none';syncForm.style.display='';}
  }
  function openSync(){syncModal.classList.remove('hidden');refreshSyncUI();}
  function closeSync(){syncModal.classList.add('hidden');}
  async function syncAuth(path){
    const username=syncUserInput.value.trim(), password=syncPassInput.value;
    if(!username||!password) return showToast('填邮箱和密码','error');
    try{
      const resp=await fetch(SYNC_API+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username,password})});
      const data=await resp.json();
      if(data.ok){localStorage.setItem(SYNC_TOKEN_KEY,data.token);localStorage.setItem(SYNC_USER_KEY,data.username);refreshSyncUI();showToast(path==='/register'?'注册成功，已登录':'登录成功','success');}
      else showToast(data.error||'失败','error');
    }catch(e){showToast('网络错误，请稍后重试','error');}
  }
  async function autoSync(){
    const t=getToken(); if(!t) return;
    try{await fetch(SYNC_API+'/upload',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+t},body:JSON.stringify({data:JSON.stringify(getBookmarks())})});}catch(e){}
  }
  async function uploadBookmarks(){
    const t=getToken(); if(!t) return showToast('先登录','error');
    try{
      syncUploadBtn.disabled=true;
      const resp=await fetch(SYNC_API+'/upload',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+t},body:JSON.stringify({data:JSON.stringify(getBookmarks())})});
      const data=await resp.json();
      showToast(data.ok?'已上传书签到云端':('上传失败: '+(data.error||'未知错误')),data.ok?'success':'error');
    }catch(e){showToast('网络错误，请稍后重试','error');}
    finally{syncUploadBtn.disabled=false;}
  }
  async function downloadBookmarks(){
    const t=getToken(); if(!t) return showToast('先登录','error');
    try{
      syncDownloadBtn.disabled=true;
      const resp=await fetch(SYNC_API+'/download',{headers:{'Authorization':'Bearer '+t}});
      const data=await resp.json();
      if(data.ok){
        const bms=JSON.parse(data.data);
        if(bms.length>0){
          const confirmed=await showConfirm('云端有 '+bms.length+' 个书签，确认覆盖本地数据？');
          if(confirmed){saveBookmarks(bms);pushBookmarksToSW(bms);renderBookmarks();showToast('已从云端恢复书签','success');}
        } else showToast('云端暂无书签数据','info');
      } else showToast(data.error||'下载失败','error');
    }catch(e){showToast('网络错误，请稍后重试','error');}
    finally{syncDownloadBtn.disabled=false;}
  }
  syncTrigger.addEventListener('click',openSync);
  syncClose.addEventListener('click',closeSync);
  syncModal.addEventListener('click',(e)=>{if(e.target===syncModal)closeSync();});
  let syncMode='/login';
  const syncLoginBtn=document.getElementById('sync-login-btn');
  syncForm.addEventListener('submit',(e)=>{e.preventDefault();syncAuth(syncMode);});
  syncRegisterBtn.addEventListener('click',()=>{
    if(syncMode==='/login'){syncMode='/register';syncPassInput.setAttribute('autocomplete','new-password');syncForm.setAttribute('action','https://sync.hdsky.us.ci/register');syncLoginBtn.textContent='注册';syncRegisterBtn.textContent='已有账号？登录';syncPassInput.focus();}
    else{syncMode='/login';syncPassInput.setAttribute('autocomplete','current-password');syncForm.setAttribute('action','https://sync.hdsky.us.ci/login');syncLoginBtn.textContent='登录';syncRegisterBtn.textContent='没有账号？注册';}
  });
  syncUploadBtn.addEventListener('click',uploadBookmarks);
  syncDownloadBtn.addEventListener('click',downloadBookmarks);
  document.getElementById('sync-gen-btn').addEventListener('click',()=>{
    const chars='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%';
    const arr=new Uint32Array(20);crypto.getRandomValues(arr);
    syncPassInput.value=[...arr].map(n=>chars[n%chars.length]).join('');
    syncPassInput.type='text';setTimeout(()=>syncPassInput.type='password',3000);
    showToast('已生成强密码，注册后让Edge保存','success');
  });
  syncResetBtn.addEventListener('click',async()=>{
    const confirmed=await showConfirm('退出后本地书签不会被删除，确认退出？');
    if(!confirmed) return;
    localStorage.removeItem(SYNC_TOKEN_KEY);localStorage.removeItem(SYNC_USER_KEY);refreshSyncUI();showToast('已退出登录','info');
  });

  // 🎬 页面入场
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.body.classList.add('ready');
    });
  });

});

/* 横竖屏切换重算壁纸与玻璃 */
(function(){
  var t;
  function refit(){
    clearTimeout(t);
    t=setTimeout(function(){
      ['wallpaper','wallpaper-overlay'].forEach(function(id){
        var el=document.getElementById(id);
        if(!el) return;
        el.style.backgroundSize='cover';
        el.style.backgroundRepeat='no-repeat';
        el.style.backgroundPosition='center center';
        void el.offsetHeight;
      });
      window.dispatchEvent(new Event('resize'));
    },120);
  }
  window.addEventListener('orientationchange',refit);
  window.addEventListener('resize',refit);
})();
