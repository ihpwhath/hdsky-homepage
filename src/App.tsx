import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { GlassButton } from './components/liquid-glass/glass-button'
import { GlassInput } from './components/liquid-glass/glass-input'
import { GlassCard } from './components/liquid-glass/glass-card'
import { Switch } from './components/liquid-glass/controls/Switch'
import { RangeSlider } from './components/liquid-glass/controls/RangeSlider'

/* ── 数据键：与旧版完全兼容，不丢书签 ── */
const K = {
  bookmarks: 'hig_newtab_bookmarks', engine: 'hig_search_engine', theme: 'hig_theme',
  mode: 'hig_glass_mode', clock: 'hig_clock_format', user: 'hig_user_name',
  wpUrl: 'hig_wallpaper_url', wpDate: 'hig_wallpaper_date', wpOk: 'hig_wallpaper_success',
  wpCredit: 'hig_wallpaper_copyright', wpBlur: 'hig_wallpaper_blur', glassBlur: 'hig_glass_blur',
  favicon: 'hig_favicon_cache_v3', token: 'hig_sync_token', syncUser: 'hig_sync_user',
  wpFav: 'hig_wallpaper_favorite', wpOn: 'hig_wallpaper_on',
}
const ls = {
  get: (k: string) => { try { return localStorage.getItem(k) } catch { return null } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v) } catch {} },
  del: (k: string) => { try { localStorage.removeItem(k) } catch {} },
}
const ORIGIN = location.hostname === 'hdsky.us.ci' ? '' : 'https://hdsky.us.ci'
const SYNC_API = 'https://sync.hdsky.us.ci'

type Bookmark = { name: string; url: string; group?: string }
const ENGINES = [
  { id: 'bing', name: 'Bing', mark: 'B', url: 'https://www.bing.com/search?q=' },
  { id: 'google', name: 'Google', mark: 'G', url: 'https://www.google.com/search?q=' },
  { id: 'baidu', name: '百度', mark: '百', url: 'https://www.baidu.com/s?wd=' },
]
const PRESETS: Bookmark[] = [
  { name: 'Bing 搜索', url: 'https://www.bing.com' }, { name: 'Google', url: 'https://www.google.com' },
  { name: 'GitHub', url: 'https://github.com' }, { name: '知乎', url: 'https://www.zhihu.com' },
  { name: 'Bilibili', url: 'https://www.bilibili.com' }, { name: '微博', url: 'https://weibo.com' },
]

function loadBookmarks(): Bookmark[] {
  try { const v = JSON.parse(ls.get(K.bookmarks) || '[]'); return Array.isArray(v) ? v : [] } catch { return [] }
}
function domainOf(url: string) { try { return new URL(url).hostname } catch { return url } }
function letterIcon(domain: string) {
  const hue = [...domain].reduce((h, c) => h + c.charCodeAt(0), 0) % 360
  const ch = (domain.replace(/^www\./, '')[0] || '?').toUpperCase()
  return 'data:image/svg+xml,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" rx="14" fill="hsl(${hue},62%,50%)"/><text x="32" y="42" text-anchor="middle" font-size="28" font-weight="600" font-family="-apple-system,sans-serif" fill="#fff">${ch}</text></svg>`)
}
function favicon(domain: string) {
  try {
    const cache = JSON.parse(ls.get(K.favicon) || '{}')
    const e = cache[domain]
    if (e?.dataUrl && Date.now() - e.ts < 7 * 864e5) return e.dataUrl as string
  } catch {}
  return `https://icons.duckduckgo.com/ip3/${domain}.ico`
}

/* ── 细线条图标（统一 1.7 线宽，太阳无脸） ── */
const I = ({ d, children }: { d?: string; children?: React.ReactNode }) => (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{d ? <path d={d} /> : children}</svg>
)
const SunIcon = () => <I><circle cx="12" cy="12" r="4" /><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7" /></I>
const MoonIcon = () => <I d="M20.2 14.8A8.6 8.6 0 1 1 9.2 3.8a7 7 0 0 0 11 11z" />
const AutoIcon = () => <I><rect x="2.5" y="3.5" width="19" height="13" rx="2" /><path d="M8.5 20.5h7M12 16.5v4" /></I>
const GearIcon = () => <I><circle cx="12" cy="12" r="3.2" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.9 2.9l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.9-2.9l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.9-2.9l.1.1a1.7 1.7 0 0 0 1.9.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5h.1a1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.9 2.9l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" /></I>
const KeyboardIcon = () => <I><rect x="2.5" y="6" width="19" height="12" rx="2.5" /><path d="M6 9.5h.01M10 9.5h.01M14 9.5h.01M18 9.5h.01M8 13h.01M12 13h.01M16 13h.01M7.5 15.8h9" /></I>
const SyncIcon = () => <I d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2" />
const StarIcon = () => <I d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z" />
const DropIcon = () => <I><circle cx="12" cy="12" r="9.5" strokeDasharray="3 3" /><path d="m5.3 5.3 13.4 13.4" /></I>
const SolidIcon = () => <I><circle cx="12" cy="12" r="9.5" fill="currentColor" fillOpacity="0.55" /></I>
const RefreshIcon = () => <I d="M21 12a9 9 0 1 1-2.6-6.4M21 3v6h-6" />
const PlusIcon = () => <I d="M12 5v14M5 12h14" />

const Card = ({ className = '', children }: { className?: string; children: React.ReactNode }) =>
  <GlassCard className={className}>{children}</GlassCard>

type Modal = null | 'add' | 'edit' | 'settings' | 'sync' | 'donate' | 'shortcuts'

export default function App() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(loadBookmarks)
  const [engine, setEngine] = useState(() => Math.max(0, ENGINES.findIndex(e => e.id === ls.get(K.engine))))
  const [theme, setTheme] = useState(ls.get(K.theme) || 'auto')
  const [clock24, setClock24] = useState(ls.get(K.clock) === '24h')
  const [userName, setUserName] = useState(ls.get(K.user) || '')
  const [now, setNow] = useState(new Date())
  const [query, setQuery] = useState('')
  const [modal, setModal] = useState<Modal>(() => location.hash === '#settings' ? 'settings' : null)
  const [toast, setToast] = useState('')
  const [confirm, setConfirm] = useState<{ msg: string; ok: () => void } | null>(null)
  const [wallpaper, setWallpaper] = useState('')
  const [credit, setCredit] = useState(ls.get(K.wpCredit)?.split(' (')[0] || '')
  const [wpOn, setWpOn] = useState(ls.get(K.wpOn) !== '0')
  const [offline, setOffline] = useState(!navigator.onLine)
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})
  const [showActions, setShowActions] = useState(-1)
  const searchRef = useRef<HTMLInputElement>(null)
  const [editIdx, setEditIdx] = useState(-1)
  const toastTimer = useRef(0)

  const say = useCallback((msg: string) => {
    setToast(msg); clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(''), 2600)
  }, [])

  const dark = theme === 'dark' || (theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches)

  /* 时钟 */
  useEffect(() => {
    const t = setInterval(() => setNow(prev => { const n = new Date(); return n.getMinutes() === prev.getMinutes() && n.getHours() === prev.getHours() ? prev : n }), 1000)
    return () => clearInterval(t)
  }, [])

  /* 壁纸：同源代理，预加载完成才一次性淡入；缓存命中不重载；不闪 */
  const loadWallpaper = useCallback(async (force = false) => {
    const today = new Date().toISOString().slice(0, 10)
    const saved = ls.get(K.wpUrl)
    const show = (raw: string) => {
      const url = `${ORIGIN}/proxy/img?u=${encodeURIComponent(raw)}`
      const img = new Image()
      img.onload = () => setWallpaper(prev => (prev === url ? prev : url))
      img.src = url
    }
    if (!force && saved && ls.get(K.wpDate) === today && ls.get(K.wpOk) === '1') { show(saved); return }
    if (saved) show(saved)
    try {
      const r = await fetch(`${ORIGIN}/proxy/bing`, { cache: 'no-store' })
      const data = await r.json()
      const im = data?.images?.[0]
      if (!im) return
      let raw = 'https://www.bing.com' + im.url
      raw = raw.replace(/_1920x1080|_1280x720/g, '_UHD')
      ls.set(K.wpUrl, raw); ls.set(K.wpDate, today); ls.set(K.wpOk, '1')
      if (im.copyright) { ls.set(K.wpCredit, im.copyright); setCredit(im.copyright.split(' (')[0]) }
      if (raw !== saved) show(raw)
    } catch { /* 保持已显示壁纸或深色兜底，不闪 */ }
  }, [])
  useEffect(() => { if (wpOn) loadWallpaper() }, [loadWallpaper, wpOn])
  useEffect(() => {
    const on = () => setOffline(false), off = () => setOffline(true)
    addEventListener('online', on); addEventListener('offline', off)
    return () => { removeEventListener('online', on); removeEventListener('offline', off) }
  }, [])

  const save = useCallback((list: Bookmark[], sync = true) => {
    setBookmarks(list); ls.set(K.bookmarks, JSON.stringify(list))
    const t = ls.get(K.token)
    if (sync && t) fetch(`${SYNC_API}/upload`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${t}` },
      body: JSON.stringify({ data: JSON.stringify(list) }),
    }).catch(() => {})
  }, [])

  useEffect(() => {
    const onStorage = (e: StorageEvent) => { if (e.key === K.bookmarks) setBookmarks(loadBookmarks()) }
    addEventListener('storage', onStorage); return () => removeEventListener('storage', onStorage)
  }, [])

  /* 快捷键 */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName
      const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)
      if ((e.key === '/' && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault(); searchRef.current?.focus(); searchRef.current?.select()
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault(); setModal('add')
      } else if (e.key === '?' && !typing) {
        setModal(m => (m === 'shortcuts' ? null : 'shortcuts'))
      } else if (e.key === 'Escape') { setModal(null); setConfirm(null); setShowActions(-1) }
    }
    addEventListener('keydown', onKey); return () => removeEventListener('keydown', onKey)
  }, [])

  const doSearch = () => {
    const val = query.trim(); if (!val) return
    const isUrl = /^https?:\/\//i.test(val) || /^(\d{1,3}\.){3}\d{1,3}(:\d+)?(\/\S*)?$/.test(val) ||
      (/^[\w-]+(\.[\w-]+)+(:\d+)?(\/\S*)?$/.test(val) && !/\s/.test(val) && /[a-z]/i.test(val.split('.').pop() || ''))
    location.href = isUrl ? (/^https?:\/\//i.test(val) ? val : 'https://' + val)
      : ENGINES[engine].url + encodeURIComponent(val)
  }

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase()
    const map = new Map<string, { bm: Bookmark; idx: number }[]>()
    bookmarks.forEach((bm, idx) => {
      if (q && !bm.name.toLowerCase().includes(q) && !bm.url.toLowerCase().includes(q)) return
      const key = bm.group || ''
      if (!map.has(key)) map.set(key, [])
      map.get(key)!.push({ bm, idx })
    })
    return [...map.entries()].sort((a, b) => (a[0] === '' ? -1 : b[0] === '' ? 1 : a[0].localeCompare(b[0])))
  }, [bookmarks, query])

  const h = now.getHours()
  const greet = h < 5 ? '夜深了 🌙' : h < 7 ? '清晨好 ☀' : h < 12 ? '上午好 ☀' : h < 14 ? '中午好 ☀' : h < 18 ? '下午好 ☀' : h < 22 ? '晚上好 🌆' : '夜深了 🌙'
  const clockText = clock24
    ? `${String(h).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
    : `${String(h % 12 || 12).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  const dateText = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日 ${'星期日星期一星期二星期三星期四星期五星期六'.slice(now.getDay() * 3, now.getDay() * 3 + 3)}`

  const cycleTheme = () => {
    const next = ['auto', 'light', 'dark'][(['auto', 'light', 'dark'].indexOf(theme) + 1) % 3]
    setTheme(next); ls.set(K.theme, next); say({ auto: '跟随系统', light: '亮色模式', dark: '暗色模式' }[next]!)
  }

  const btnCls = 'w-12 !px-0 shrink-0'
  const ctrl = (label: string, icon: React.ReactNode, onClick: () => void) => (
    <GlassButton key={label} size="lg" className={btnCls} aria-label={label} title={label} onClick={onClick} icon={icon} />
  )

  return (
      <div className={`${dark ? 'dark' : ''} relative min-h-dvh w-full max-w-[100vw] overflow-x-clip text-white`}>
        <div className="wallpaper base-bg" style={{ ...(wpOn && wallpaper ? { backgroundImage: `url(${wallpaper})` } : {}), filter: wpBlur ? `blur(${wpBlur}px)` : undefined }} />
        <div className="wallpaper-scrim" />

        {/* 固定控件：玻璃只在这里，滚动不重绘 */}
        <header className="fixed inset-x-0 top-0 z-30 flex w-full max-w-[100vw] items-start justify-between p-3 sm:p-4" style={{ paddingTop: 'max(12px, env(safe-area-inset-top))', paddingLeft: 'max(20px, env(safe-area-inset-left))', paddingRight: 'max(20px, env(safe-area-inset-right))' }}>
          <div className="flex shrink-0 gap-2">
            {ctrl('切换颜色主题', theme === 'light' ? <SunIcon /> : theme === 'dark' ? <MoonIcon /> : <AutoIcon />, cycleTheme)}
          </div>
          <div className="flex shrink-0 gap-2">
            {ctrl('快捷键帮助', <KeyboardIcon />, () => setModal('shortcuts'))}
            {ctrl('设置', <GearIcon />, () => setModal('settings'))}
          </div>
        </header>
        <div className="fixed bottom-4 left-3 z-30 sm:left-4" style={{ bottom: 'max(16px, env(safe-area-inset-bottom))' }}>
          {ctrl('云端同步', <SyncIcon />, () => setModal('sync'))}
        </div>
        <div className="fixed bottom-4 right-3 z-30 flex gap-2 sm:right-4" style={{ bottom: 'max(16px, env(safe-area-inset-bottom))' }}>
          {ctrl('刷新壁纸', <RefreshIcon />, () => { if (!wpOn) { setWpOn(true); ls.set(K.wpOn, '1') } loadWallpaper(true); say('正在刷新壁纸') })}
          {ctrl('赞赏支持', <span className="text-[17px] leading-none">♥</span>, () => setModal('donate'))}
        </div>

        {offline && <div className="fixed left-1/2 top-16 z-30 -translate-x-1/2 rounded-full bg-black/45 px-4 py-1.5 text-xs font-semibold">离线模式 · 展示缓存壁纸与书签</div>}

        <main className="relative z-10 mx-auto flex min-h-dvh w-full max-w-3xl flex-col items-center px-4 pb-28" style={{ paddingTop: 'calc(max(12px, env(safe-area-inset-top)) + 68px)' }}>
          <section className="rise w-full text-center">
            <div className="text-base font-medium text-white/95" style={{ textShadow: '0 1px 14px rgba(90,30,55,.45)' }}>{dateText}</div>
            <GlassCard surface="clear" className="mx-auto w-fit max-w-full rounded-[36px] px-8 py-2 sm:px-12"><button className="glass-clock block w-full cursor-pointer outline-none" title="点击切换 12/24 小时制" aria-label={`当前时间 ${clockText}，点击切换 12/24 小时制`}
              onClick={() => { const v = !clock24; setClock24(v); ls.set(K.clock, v ? '24h' : '12h') }}>
              <span>{clockText.replace(':', '')}</span>
              {!clock24 && <span className="glass-clock-ampm">{h < 12 ? 'AM' : 'PM'}</span>}
            </button></GlassCard>
            <div className="text-xl font-medium text-white" style={{ textShadow: '0 1px 14px rgba(90,30,55,.45)' }}>{greet}{userName ? `，${userName}` : ''}</div>
          </section>

          <div className="rise mt-5 w-full max-w-xl" style={{ animationDelay: '.06s' }}>
            <GlassInput
              ref={searchRef as never} size="lg" clearable clearLabel="清除"
              className="w-full" value={query} autoFocus autoComplete="off"
              placeholder={`用 ${ENGINES[engine].name} 搜索，或输入网址`}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
              onKeyDown={(e: React.KeyboardEvent) => { if (e.key === 'Enter') doSearch() }}
              end={
                <GlassButton size="sm" aria-label="切换搜索引擎" title={`搜索引擎：${ENGINES[engine].name}（点击切换）`}
                  className="w-8 !px-0"
                  onClick={() => { const n = (engine + 1) % ENGINES.length; setEngine(n); ls.set(K.engine, ENGINES[n].id) }}>
                  {ENGINES[engine].mark}
                </GlassButton>
              }
            />
          </div>

          <div className="rise mt-6 w-full space-y-4" style={{ animationDelay: '.12s' }}>
            {bookmarks.length === 0 ? (
              <Card className="rounded-[28px] px-6 py-10 text-center">
                <div className="text-lg font-medium">还没有书签</div>
                <p className="mt-1 text-sm opacity-85">点下方 + 添加，或点左下角同步从云端恢复</p>
                <GlassButton size="md" className="mt-4"
                  onClick={() => {
                    const urls = new Set(bookmarks.map(b => b.url))
                    const add = PRESETS.filter(b => !urls.has(b.url))
                    save([...bookmarks, ...add]); say(`已添加 ${add.length} 个示例书签`)
                  }}>添加示例书签</GlassButton>
              </Card>
            ) : groups.map(([group, items]) => (
              <Card key={group || '__default'} className="rounded-[28px] px-4 py-3 sm:px-5">
                <button className="flex w-full items-center gap-2 py-1 text-left text-sm font-semibold"
                  aria-expanded={!collapsed[group]}
                  onClick={() => setCollapsed(c => ({ ...c, [group]: !c[group] }))}>
                  <span className="text-[10px] opacity-80">{collapsed[group] ? '▶' : '▼'}</span>
                  {group || '默认'} · {items.length}
                </button>
                {!collapsed[group] && (
                  <div className="grid grid-cols-4 gap-2 py-2 sm:grid-cols-6">
                    {items.map(({ bm, idx }) => (
                      <div key={idx} className={`bookmark-wrap relative ${showActions === idx ? 'show-actions' : ''}`}
                        draggable
                        onDragStart={e => e.dataTransfer.setData('text/plain', String(idx))}
                        onDragOver={e => e.preventDefault()}
                        onDrop={e => {
                          e.preventDefault()
                          const from = Number(e.dataTransfer.getData('text/plain'))
                          if (Number.isNaN(from) || from === idx) return
                          const list = [...bookmarks]; const [moved] = list.splice(from, 1); list.splice(idx, 0, moved); save(list)
                        }}
                        onContextMenu={e => { e.preventDefault(); setShowActions(showActions === idx ? -1 : idx) }}>
                        <a href={bm.url} className="flex flex-col items-center gap-1.5 rounded-2xl px-1 py-2.5 transition hover:bg-white/15">
                          <img src={favicon(domainOf(bm.url))} alt="" width="44" height="44" loading="lazy"
                            className="h-11 w-11 rounded-[13px] bg-white/90 object-cover shadow"
                            onError={e => { (e.target as HTMLImageElement).src = letterIcon(domainOf(bm.url)) }} />
                          <span className="w-full truncate text-center text-xs">{bm.name}</span>
                        </a>
                        <div className="bookmark-actions absolute -top-1 right-0 z-10 flex gap-1">
                          <GlassButton size="sm" aria-label={`编辑 ${bm.name}`} className="w-8 !px-0" onClick={() => { setEditIdx(idx); setModal('edit') }}>✎</GlassButton>
                          <GlassButton size="sm" aria-label={`新标签页打开 ${bm.name}`} className="w-8 !px-0" onClick={() => open(bm.url, '_blank')}>↗</GlassButton>
                          <GlassButton size="sm" material="tinted" aria-label={`删除 ${bm.name}`} className="w-8 !px-0 bg-[#ff2d55] text-white" onClick={() => setConfirm({ msg: `删除书签「${bm.name}」？`, ok: () => { save(bookmarks.filter((_, i) => i !== idx)); say('已删除') } })}>×</GlassButton>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            ))}
          </div>

          <div className="mt-6">
            <GlassButton size="lg" className="w-12 !px-0" aria-label="添加书签" title="添加书签"
              icon={<PlusIcon />} onClick={() => setModal('add')} />
          </div>
          {wpOn && credit && <div className="mt-8 text-center text-xs text-white/75" style={{ textShadow: '0 1px 8px rgba(0,0,0,.5)' }}>{credit}</div>}
        </main>

        {modal && (
          <Panels modal={modal} close={() => setModal(null)} bookmarks={bookmarks} save={save} say={say}
            userName={userName} setUserName={(v: string) => { setUserName(v); ls.set(K.user, v) }}
            editIdx={editIdx} setConfirm={setConfirm} wpBlur={wpBlur} setWpBlur={(v: number) => { setWpBlur(v); ls.set(K.wpBlur, String(v)) }} wpOn={wpOn} setWpOn={(v: boolean) => { setWpOn(v); ls.set(K.wpOn, v ? '1' : '0') }} />
        )}
        {confirm && (
          <Overlay close={() => setConfirm(null)}>
            <h3 className="text-lg font-semibold">提示</h3>
            <p className="mt-2 text-sm opacity-85">{confirm.msg}</p>
            <div className="mt-5 flex justify-end gap-2">
              <Ghost onClick={() => setConfirm(null)}>取消</Ghost>
              <Primary onClick={() => { confirm.ok(); setConfirm(null) }}>确认</Primary>
            </div>
          </Overlay>
        )}
        {toast && <div className="toast fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-slate-900/88 px-5 py-2.5 text-sm font-medium text-white shadow-xl">{toast}</div>}
      </div>
  )

}

function Overlay({ children, close }: { children: React.ReactNode; close: () => void }) {
  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/35 p-3 sm:items-center" role="dialog" aria-modal="true"
      onClick={e => { if (e.target === e.currentTarget) close() }}>
      <GlassCard surface="hybrid" className="panel rise max-h-[88dvh] w-full max-w-md overflow-y-auto rounded-[26px] p-5">{children}</GlassCard>
    </div>
  )
}
const PanelHead = ({ title, close }: { title: string; close: () => void }) => (
  <div className="mb-4 flex items-center justify-between">
    <h3 className="text-lg font-semibold">{title}</h3>
    <GlassButton size="sm" aria-label="关闭" className="w-8 !px-0" onClick={close}>×</GlassButton>
  </div>
)
const Primary = ({ children, onClick }: { children: React.ReactNode; onClick: () => void }) => (
  <GlassButton size="md" material="tinted" className="bg-[#ff2d55] text-white" onClick={onClick}>{children}</GlassButton>
)
const Ghost = ({ children, onClick }: { children: React.ReactNode; onClick: () => void }) => (
  <GlassButton size="md" onClick={onClick}>{children}</GlassButton>
)

function Panels(p: {
  modal: Exclude<Modal, null>; close: () => void; bookmarks: Bookmark[]
  save: (l: Bookmark[], sync?: boolean) => void; say: (m: string) => void
  userName: string; setUserName: (v: string) => void; editIdx: number
  wpOn: boolean; setWpOn: (v: boolean) => void; wpBlur: number; setWpBlur: (v: number) => void
  setConfirm: (c: { msg: string; ok: () => void } | null) => void
}) {
  const editing = p.modal === 'edit' ? p.bookmarks[p.editIdx] : undefined
  const [name, setName] = useState(editing?.name || '')
  const [url, setUrl] = useState(editing?.url || '')
  const [group, setGroup] = useState(editing?.group || '')
  const [tab, setTab] = useState<'donate' | 'contact'>('donate')
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [syncMode, setSyncMode] = useState<'/login' | '/register'>('/login')
  const [syncUser, setSyncUser] = useState(ls.get(K.syncUser) || '')

  useEffect(() => {
    if (p.modal === 'add') navigator.clipboard?.readText().then(t => { if (t?.trim()) setUrl(u => u || t.trim()) }).catch(() => {})
  }, [p.modal])

  if (p.modal === 'add' || p.modal === 'edit') {
    const submit = () => {
      if (!name.trim() || !url.trim()) return p.say('请填写书签名称与网址')
      const bm = { name: name.trim(), url: url.trim().startsWith('http') ? url.trim() : 'https://' + url.trim(), group: group.trim() }
      if (p.modal === 'add') { p.save([...p.bookmarks, bm]); p.say(`已添加「${bm.name}」`) }
      else { const list = [...p.bookmarks]; list[p.editIdx] = bm; p.save(list); p.say(`已更新「${bm.name}」`) }
      p.close()
    }
    return <Overlay close={p.close}>
      <PanelHead title={p.modal === 'add' ? '添加新书签' : '编辑书签'} close={p.close} />
      <div className="space-y-3">
        <GlassInput size="md" className="w-full" placeholder="网站名称" value={name} autoFocus onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)} onKeyDown={(e: React.KeyboardEvent) => e.key === 'Enter' && submit()} />
        <div className="flex gap-2">
          <GlassInput size="md" className="w-full" type="url" placeholder="网址 (例如 https://v2ex.com)" value={url} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUrl(e.target.value)} onKeyDown={(e: React.KeyboardEvent) => e.key === 'Enter' && submit()} />
          <Ghost onClick={async () => { try { setUrl((await navigator.clipboard.readText()).trim()) } catch {} }}>粘贴</Ghost>
        </div>
        <GlassInput size="md" className="w-full" placeholder="分组（选填，如「工作」「娱乐」）" maxLength={30} value={group} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setGroup(e.target.value)} />
      </div>
      <div className="mt-5 flex justify-end gap-2"><Ghost onClick={p.close}>取消</Ghost><Primary onClick={submit}>保存</Primary></div>
    </Overlay>
  }

  if (p.modal === 'donate') return <Overlay close={p.close}>
    <PanelHead title="♥ 赞赏与联系" close={p.close} />
    <div className="mb-4 flex gap-2">
      {(['donate', 'contact'] as const).map(t => (
        <GlassButton key={t} size="md" material={tab === t ? 'tinted' : 'clear'} className={`flex-1 ${tab === t ? 'bg-[#ff2d55] text-white' : ''}`}
          onClick={() => setTab(t)}>{t === 'donate' ? '♥ 赞赏支持' : '💬 联系作者'}</GlassButton>
      ))}
    </div>
    <p className="text-center text-sm opacity-85">{tab === 'donate' ? '如果你喜欢这个新标签页，欢迎请开发者喝杯 ☕' : '欢迎添加作者微信，交流反馈与建议'}</p>
    <div className="mx-auto mt-4 w-fit rounded-3xl bg-white p-3 shadow">
      <img src={tab === 'donate' ? 'assets/donate-qr.png' : 'assets/contact-qr.png'}
        alt={tab === 'donate' ? '赞赏码' : '微信二维码'} className="block h-60 w-60 object-contain" />
    </div>
    <p className="mt-4 text-center text-sm opacity-75">{tab === 'donate' ? '每一份支持都是前进的动力' : '期待与你的交流'}</p>
  </Overlay>

  if (p.modal === 'shortcuts') return <Overlay close={p.close}>
    <PanelHead title="快捷键" close={p.close} />
    <div className="space-y-2.5 text-sm">
      {[['/', '快速聚焦搜索栏'], ['Ctrl+K', '全局聚焦并选中搜索框'], ['Ctrl+B', '快速新建书签'], ['?', '显示/隐藏快捷键说明'], ['Esc', '关闭当前浮窗'], ['Enter', '确认 / 执行搜索']].map(([k, d]) => (
        <div key={k} className="flex items-center justify-between">
          <kbd className="rounded-lg bg-black/8 px-2.5 py-1 font-mono text-xs dark:bg-white/14">{k}</kbd><span className="opacity-85">{d}</span>
        </div>
      ))}
    </div>
  </Overlay>

  if (p.modal === 'settings') return <Overlay close={p.close}>
    <PanelHead title="设置" close={p.close} />
    <div className="space-y-5 text-sm">
      <div>
        <div className="mb-2 font-medium">浏览器主页插件</div>
        <GlassButton asChild size="md"><a href="https://github.com/ihpwhath/hdsky-homepage/archive/refs/heads/main.zip" download>↓ 下载插件（设为浏览器主页）</a></GlassButton>
        <p className="mt-1.5 text-xs opacity-70">解压后在 edge://extensions 开启开发人员模式，加载解压缩的扩展</p>
      </div>
      <label className="block"><span className="mb-2 block font-medium">问候用户名</span>
        <GlassInput size="md" className="w-full" maxLength={20} placeholder="留空则不显示称呼" value={p.userName} onChange={(e: React.ChangeEvent<HTMLInputElement>) => p.setUserName(e.target.value.trim())} /></label>
      <Switch label="必应壁纸背景" description="4K 必应图，关掉用纯净底色" color="#ff2d55" checked={p.wpOn} onChange={p.setWpOn} />
      <div>
        <RangeSlider label="壁纸虚化程度" color="#ff2d55" min={0} max={20} step={1} value={p.wpBlur}
          onChange={v => p.setWpBlur(v)} />
        <span className="mt-1 block text-xs opacity-70">刷新页面后生效</span>
      </div>
      <div>
        <div className="mb-2 font-medium">书签本地备份</div>
        <div className="flex gap-2">
          <Ghost onClick={() => {
            if (!p.bookmarks.length) return p.say('暂无书签可导出')
            const a = document.createElement('a')
            a.href = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(p.bookmarks, null, 2))
            a.download = `hig_bookmarks_backup_${new Date().toISOString().slice(0, 10)}.json`; a.click()
            p.say(`已导出 ${p.bookmarks.length} 个书签`)
          }}>↑ 导出备份</Ghost>
          <label className="inline-flex cursor-pointer items-center rounded-full border border-black/10 bg-white/50 px-5 py-2.5 font-medium backdrop-blur-md dark:border-white/15 dark:bg-white/10">↓ 导入书签
            <input type="file" accept=".json" className="hidden" onChange={e => {
              const f = e.target.files?.[0]; if (!f) return
              f.text().then(t => {
                try {
                  const list = JSON.parse(t)
                  if (Array.isArray(list) && list.length) p.setConfirm({
                    msg: `读取到 ${list.length} 个书签，导入并覆盖当前列表？`,
                    ok: () => { p.save(list); p.say(`成功导入 ${list.length} 个书签`); p.close() },
                  })
                  else p.say('JSON 文件中没有有效书签数组')
                } catch { p.say('无法解析 JSON 文件') }
              })
            }} /></label>
        </div>
      </div>
    </div>
  </Overlay>

  /* 云同步 */
  const logged = !!(ls.get(K.token) && syncUser)
  const auth = async () => {
    if (!email.trim() || !pass) return p.say('填邮箱和密码')
    try {
      const r = await fetch(SYNC_API + syncMode, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: email.trim(), password: pass }),
      })
      const d = await r.json()
      if (d.ok) { ls.set(K.token, d.token); ls.set(K.syncUser, d.username); setSyncUser(d.username); p.say(syncMode === '/register' ? '注册成功，已登录' : '登录成功') }
      else p.say(d.error || '失败')
    } catch { p.say('网络错误，请稍后重试') }
  }
  return <Overlay close={p.close}>
    <PanelHead title="云端同步" close={p.close} />
    <p className="mb-4 text-sm opacity-85">用邮箱和密码同步书签，换设备登录同一账号即可</p>
    {logged ? (
      <div className="space-y-3">
        <p className="text-sm">已登录：<b>{syncUser}</b></p>
        <GlassButton size="lg" material="tinted" className="w-full bg-[#ff2d55] text-white" onClick={async () => {
          try {
            const r = await fetch(`${SYNC_API}/upload`, {
              method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${ls.get(K.token)}` },
              body: JSON.stringify({ data: JSON.stringify(p.bookmarks) }),
            }); const d = await r.json(); p.say(d.ok ? '已上传书签到云端' : '上传失败')
          } catch { p.say('网络错误，请稍后重试') }
        }}>上传书签到云端</GlassButton>
        <GlassButton size="lg" className="w-full" onClick={async () => {
          try {
            const r = await fetch(`${SYNC_API}/download`, { headers: { Authorization: `Bearer ${ls.get(K.token)}` } })
            const d = await r.json()
            if (d.ok) {
              const bms = JSON.parse(d.data)
              if (bms.length) p.setConfirm({ msg: `云端有 ${bms.length} 个书签，确认覆盖本地数据？`, ok: () => { p.save(bms, false); p.say('已从云端恢复书签'); p.close() } })
              else p.say('云端暂无书签数据')
            } else p.say(d.error || '下载失败')
          } catch { p.say('网络错误，请稍后重试') }
        }}>从云端恢复</GlassButton>
        <GlassButton size="md" className="w-full text-red-500" onClick={() =>
          p.setConfirm({ msg: '退出后本地书签不会被删除，确认退出？', ok: () => { ls.del(K.token); ls.del(K.syncUser); setSyncUser(''); p.say('已退出登录') } })}>退出登录</GlassButton>
      </div>
    ) : (
      <form className="space-y-3" onSubmit={e => { e.preventDefault(); auth() }}>
        <GlassInput size="md" className="w-full" type="email" placeholder="邮箱" autoComplete="email" required value={email} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)} />
        <div className="flex gap-2">
          <GlassInput size="md" className="w-full" type="password" placeholder="密码（至少6位）" autoComplete={syncMode === '/register' ? 'new-password' : 'current-password'} required value={pass} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPass(e.target.value)} />
          <Ghost onClick={() => {
            const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%'
            const arr = new Uint32Array(20); crypto.getRandomValues(arr)
            setPass([...arr].map(n => chars[n % chars.length]).join('')); p.say('已生成强密码，注册后让浏览器保存')
          }}>🎲</Ghost>
        </div>
        <GlassButton type="submit" size="lg" material="tinted" className="w-full bg-[#ff2d55] text-white">{syncMode === '/login' ? '登录' : '注册'}</GlassButton>
        <GlassButton size="md" className="w-full"
          onClick={() => setSyncMode(syncMode === '/login' ? '/register' : '/login')}>
          {syncMode === '/login' ? '没有账号？注册' : '已有账号？登录'}</GlassButton>
      </form>
    )}
  </Overlay>
}
