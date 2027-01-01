(function () {
  try {
    var t = localStorage.getItem('hig_theme') || 'auto';
    var dark =
      t === 'dark' ||
      (t === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    var root = document.documentElement;
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    root.classList.toggle('dark', dark);
    root.style.colorScheme = dark ? 'dark' : 'light';
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', dark ? '#0b0e14' : '#e8edf5');
    var gm = localStorage.getItem('hig_glass_mode');
    if (gm && gm !== 'transparent') localStorage.setItem('hig_glass_mode', 'transparent');
    localStorage.removeItem('hig_wallpaper_favorite');
  } catch (e) {}
})();
