import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import type Hls from 'hls.js'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  Download,
  ExternalLink,
  FileText,
  Flame,
  HeartHandshake,
  Landmark,
  Languages,
  LibraryBig,
  Link2,
  Menu,
  MessageSquareQuote,
  Mic,
  Newspaper,
  Play,
  Scale,
  ShieldCheck,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import {
  VERIFIED_DATE,
  faqs,
  sourceArchive,
  sources,
  timeline,
  tracks,
  updates,
  videoArchive,
  type ArchiveFormat,
  type ArchiveItem,
  type FactItem,
  type Language,
  type Localized,
  type SourceCategory,
  type VideoItem,
} from './content'
import {
  isLanguage,
  languageOptions,
  rtlLanguages,
  tr,
  translateTree,
  tx,
} from './i18n'
import './App.css'

const baseUi = {
  zh: {
    title: '归途档案馆｜梁杰财案公开信息追踪',
    brand: '归途档案馆',
    brandEn: 'THE WAY HOME ARCHIVE',
    independent: '独立公开资料整理 · 非官方网站',
    language: '语言',
    languageLabel: '选择语言',
    translationNote: '其他语言为辅助译文；事实与表述以原始来源为准。',
    soundOn: '轻音乐已开启',
    soundOff: '开启轻音乐与音效',
    soundEnabled: '轻音乐与音效：开',
    soundMuted: '轻音乐与音效：关',
    shelfKicker: 'PUBLIC RECORD READING ROOM · NEW YORK · 2026',
    shelfTitle: '一架一案，一页一源。',
    shelfDeck: '这里只保留可追溯的公开记录。打开案卷，按时间、影像、司法程序与来源逐页阅读。',
    openCase: '打开案卷',
    coverTitle: '梁杰财案',
    coverSubtitle: '公开信息追踪',
    coverMeta: 'CASE FILE · NYC / 2026',
    catalog: '案卷目录',
    catalogMobile: '打开目录',
    closeCatalog: '关闭目录',
    backShelf: '返回书架',
    exportTimeline: '导出时间线',
    exported: '已导出',
    previous: '上一页',
    next: '下一页',
    jumpTo: '跳至页面',
    page: '页',
    chapterLabels: {
      summary: '悼念首页', latest: '最新进展', timeline: '案件时间线', video: '影像档案',
      process: '司法流程', verification: '事实核查', sources: '来源档案', prayer: '众人祈愿',
    },
    summaryTitle: '记得梁杰财',
    memorialKicker: 'IN LOVING MEMORY · NEW YORK / 2026',
    memorialText: '我们记住的，不只是一桩案件，更是一位曾在深夜下班后踏上归途的父亲、丈夫与家人。',
    memorialWish: '愿逝者安息，愿家属得到支撑，愿每个人都能平安回家。',
    memorialPhotoAlt: '梁杰财生前照片',
    memorialPhotoCaption: '梁杰财生前照片（画面裁切）',
    photoCredit: '照片来源',
    beginReading: '开始翻页',
    viewCatalog: '查看目录',
    readingGuide: '从最新进展开始，沿时间线、影像、司法流程与原始来源逐页阅读。',
    sourceCount: '独立来源',
    latestLabel: '最新进展',
    timelineLabel: '时间节点',
    questionLabel: '事实核查问题',
    official: '官方确认',
    media: '媒体报道',
    statement: '相关方声明',
    published: '发布',
    reviewed: '核验',
    copyNode: '复制本页链接',
    copiedNode: '链接已复制',
    playVideo: '播放视频',
    closeVideo: '收起视频',
    videoUnavailable: '视频暂时无法加载，请通过原始来源观看。',
    sourceNote: '视频仅含采访与集会，不播放袭击过程。',
    processLabel: '案发年龄与司法路径',
    processNote: '起诉不等于定罪；不作量刑预测。',
    generalRule: '一般规则',
    generalRuleTitle: '16或17岁者被控重罪时',
    generalRuleBody: '案件先进入最高法院或县法院的少年庭（Youth Part）；依法仍可移送家庭法院。13至15岁者被控特定严重暴力重罪时，也可能进入少年庭。不能把某一年龄段机械对应到唯一结果。',
    officialGuide: '阅读纽约州法院官方说明',
    noIdentity: '全站仅以案发年龄区分涉案者，不展示其姓名、照片、学校、住址或社交账号。',
    sourceArchiveLabel: '来源档案',
    openOriginal: '打开原始来源',
    prayerKicker: 'A LIGHT FOR THE WAY HOME',
    prayerTitle: '众人的祈愿',
    prayerDeck: '为梁杰财，也为其家人与所有盼望平安归家的人，留一束光。',
    choosePrayer: '选择一句祈愿',
    prayerIntentions: ['愿逝者安息', '愿家属得到支撑', '愿事实与正义被看见', '愿每个人平安回家'],
    lightCandle: '点亮蜡烛',
    extinguishCandle: '熄灭蜡烛',
    candleLitMessage: '这束光已为你的祈愿点亮',
    candleLocal: '祈愿与烛光仅保存在这台设备上，不会公开提交，也不显示虚构的参与人数。',
    prayerClosing: '愿记忆不被遗忘，愿归途总有灯光。',
    disclaimer: '本站为独立公开信息整理，不代表受害者家属、司法机关或任何倡导组织。内容仅供信息参考，不构成法律意见。',
    footerLine: '愿事实被看见，愿每个人平安回家。',
    archiveFormats: {
      report: '报道', video: '视频', interview: '采访', family: '家属发言', donation: '捐款更新', official: '官方文件',
    },
  },
  en: {
    title: 'The Way Home Archive | Liang Jie Cai Case Public Record',
    brand: 'THE WAY HOME',
    brandEn: 'PUBLIC RECORD ARCHIVE',
    independent: 'Independent public-record review · Not an official website',
    language: 'Language',
    languageLabel: 'Select language',
    translationNote: 'Translations are assisted translations; the original linked sources prevail.',
    soundOn: 'Music and sound on',
    soundOff: 'Enable ambient music and sound',
    soundEnabled: 'Music and sound: on',
    soundMuted: 'Music and sound: off',
    shelfKicker: 'PUBLIC RECORD READING ROOM · NEW YORK · 2026',
    shelfTitle: 'One case. One volume. One source per page.',
    shelfDeck: 'Only traceable public records are retained. Open the case volume and read chronology, footage, legal process, and sources page by page.',
    openCase: 'Open case file',
    coverTitle: 'The Liang Case',
    coverSubtitle: 'A public record',
    coverMeta: 'CASE FILE · NYC / 2026',
    catalog: 'Volume contents',
    catalogMobile: 'Open contents',
    closeCatalog: 'Close contents',
    backShelf: 'Back to shelf',
    exportTimeline: 'Export timeline',
    exported: 'Exported',
    previous: 'Previous page',
    next: 'Next page',
    jumpTo: 'Jump to page',
    page: 'Page',
    chapterLabels: {
      summary: 'In remembrance', latest: 'Latest developments', timeline: 'Case chronology', video: 'Video files',
      process: 'Legal process', verification: 'Fact check', sources: 'Source archive', prayer: 'Shared prayers',
    },
    summaryTitle: 'Remembering Jacky Liang',
    memorialKicker: 'IN LOVING MEMORY · NEW YORK / 2026',
    memorialText: 'We remember more than a case. We remember a father, a husband, and a family member who was on his way home after a late shift.',
    memorialWish: 'May he rest in peace. May his family be supported. May everyone get home safely.',
    memorialPhotoAlt: 'A photograph of Jacky Jie Cai Liang during his lifetime',
    memorialPhotoCaption: 'Photograph of Liang during his lifetime (cropped)',
    photoCredit: 'Photo source',
    beginReading: 'Begin reading',
    viewCatalog: 'View contents',
    readingGuide: 'Continue through the latest developments, chronology, video files, legal process, and original sources.',
    sourceCount: 'Unique sources',
    latestLabel: 'Latest development',
    timelineLabel: 'Timeline node',
    questionLabel: 'Fact-check question',
    official: 'Official record',
    media: 'Media report',
    statement: 'Interested-party statement',
    published: 'Published',
    reviewed: 'Reviewed',
    copyNode: 'Copy page link',
    copiedNode: 'Link copied',
    playVideo: 'Play video',
    closeVideo: 'Close video',
    videoUnavailable: 'The video could not be loaded. Use the original-source link to watch it.',
    sourceNote: 'The selected footage contains interviews and the rally, not the attack itself.',
    processLabel: 'Age at the incident and legal path',
    processNote: 'An indictment is not a conviction. No sentence prediction.',
    generalRule: 'General rule',
    generalRuleTitle: 'When a 16- or 17-year-old is charged with a felony',
    generalRuleBody: 'The case begins in the Youth Part of Supreme or County Court and may still be transferred to Family Court. Some serious violent felony charges involving 13- to 15-year-olds may also begin in Youth Part. Age alone does not produce one mechanical outcome.',
    officialGuide: 'Read the official New York Courts guide',
    noIdentity: 'Accused youths are distinguished only by age at the incident. No names, photographs, schools, addresses, or social accounts are displayed.',
    sourceArchiveLabel: 'Source archive',
    openOriginal: 'Open original source',
    prayerKicker: 'A LIGHT FOR THE WAY HOME',
    prayerTitle: 'A shared page of remembrance',
    prayerDeck: 'Leave a light for Liang, for his family, and for everyone hoping to return home safely.',
    choosePrayer: 'Choose an intention',
    prayerIntentions: ['May he rest in peace', 'May his family be supported', 'May facts and justice be seen', 'May everyone get home safely'],
    lightCandle: 'Light a candle',
    extinguishCandle: 'Extinguish candle',
    candleLitMessage: 'This light is now holding your intention',
    candleLocal: 'Your intention and candle remain on this device only. Nothing is publicly submitted, and no invented participation count is shown.',
    prayerClosing: 'May memory endure. May every journey home be lit.',
    disclaimer: 'This independent public-information project does not represent the family, any court, or any advocacy organization. It is for reference only and is not legal advice.',
    footerLine: 'Let facts be seen. Let everyone get home safely.',
    archiveFormats: {
      report: 'Report', video: 'Video', interview: 'Interview', family: 'Family statement', donation: 'Fundraising update', official: 'Official record',
    },
  },
} as const

function localizedUi(code: Language) {
  if (code === 'zh') return baseUi.zh
  if (code === 'en') return baseUi.en
  const translated = translateTree(baseUi.en, code)
  return {
    ...translated,
    // Keep the project's name and archival Latin kickers stable across translations.
    brand: baseUi.en.brand,
    brandEn: baseUi.en.brandEn,
    coverMeta: baseUi.en.coverMeta,
    shelfKicker: baseUi.en.shelfKicker,
    memorialKicker: baseUi.en.memorialKicker,
    prayerKicker: baseUi.en.prayerKicker,
  }
}

const ui = Object.fromEntries(
  languageOptions.map(({ code }) => [code, localizedUi(code)]),
) as unknown as Record<Language, typeof baseUi.en>

type Chapter = keyof typeof ui.zh.chapterLabels
type TrackItem = (typeof tracks)[number]
type BookPage =
  | { id: string; chapter: Chapter; kind: 'summary' }
  | { id: string; chapter: Chapter; kind: 'rule' }
  | { id: string; chapter: Chapter; kind: 'fact'; item: FactItem; context: 'latest' | 'timeline' | 'faq' }
  | { id: string; chapter: Chapter; kind: 'video'; item: VideoItem }
  | { id: string; chapter: Chapter; kind: 'track'; item: TrackItem }
  | { id: string; chapter: Chapter; kind: 'source'; item: ArchiveItem }
  | { id: string; chapter: Chapter; kind: 'prayer' }

type CandleState = { lit: boolean; intention: number }

const bookPages: BookPage[] = [
  { id: 'summary', chapter: 'summary', kind: 'summary' },
  ...updates.map((item): BookPage => ({ id: `latest-${item.id}`, chapter: 'latest', kind: 'fact', item, context: 'latest' })),
  ...timeline.map((item): BookPage => ({ id: `timeline-${item.id}`, chapter: 'timeline', kind: 'fact', item, context: 'timeline' })),
  ...videoArchive.map((item): BookPage => ({ id: `video-${item.id}`, chapter: 'video', kind: 'video', item })),
  ...tracks.map((item): BookPage => ({ id: `track-${item.id}`, chapter: 'process', kind: 'track', item })),
  { id: 'legal-rule', chapter: 'process', kind: 'rule' },
  ...faqs.map((item): BookPage => ({ id: `faq-${item.id}`, chapter: 'verification', kind: 'fact', item, context: 'faq' })),
  ...sourceArchive.map((item): BookPage => ({ id: `source-${item.id}`, chapter: 'sources', kind: 'source', item })),
  { id: 'prayer', chapter: 'prayer', kind: 'prayer' },
]

const chapters: Chapter[] = ['summary', 'latest', 'timeline', 'video', 'process', 'verification', 'sources', 'prayer']
const categoryKey: Record<SourceCategory, 'official' | 'media' | 'statement'> = {
  official: 'official', media: 'media', statement: 'statement',
}
const archiveIcons: Record<ArchiveFormat, typeof Newspaper> = {
  report: Newspaper, video: Play, interview: Mic, family: MessageSquareQuote, donation: HeartHandshake, official: Landmark,
}

type PageImage = { src: string; alt: Localized; caption: Localized }
const attorneyImage: PageImage = {
  src: videoArchive[0].poster,
  alt: { zh: 'ABC News家属律师远程采访画面', en: 'ABC News remote interview with the family attorney' },
  caption: { zh: '家属律师采访影像截图', en: 'Still from the family attorney interview' },
}
const rallyImage: PageImage = {
  src: videoArchive[1].poster,
  alt: { zh: '纽约悼念集会现场影像画面', en: 'Footage from the New York memorial rally' },
  caption: { zh: '纽约悼念集会影像截图 · ABC News', en: 'Still from the New York memorial rally · ABC News' },
}
const pageImages: Record<string, PageImage> = {
  'timeline-march': rallyImage,
  'source-ap-march': rallyImage,
  'source-abc-attorney-video': attorneyImage,
  'source-abc-rally-video': rallyImage,
}

const dateLocales: Record<Language, string> = {
  zh: 'zh-CN', en: 'en-US', ar: 'ar', bn: 'bn', de: 'de', es: 'es', fr: 'fr', hi: 'hi',
  id: 'id', it: 'it', ja: 'ja', ko: 'ko', ms: 'ms', nl: 'nl', pl: 'pl', pt: 'pt', ru: 'ru',
  sw: 'sw', th: 'th', tr: 'tr', ur: 'ur', vi: 'vi',
}

function formatDate(date: string, lang: Language, withYear = true) {
  try {
    return new Intl.DateTimeFormat(dateLocales[lang], {
      month: 'short', day: 'numeric', ...(withYear ? { year: 'numeric' } : {}),
    }).format(new Date(`${date}T12:00:00`))
  } catch {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short', day: 'numeric', ...(withYear ? { year: 'numeric' } : {}),
    }).format(new Date(`${date}T12:00:00`))
  }
}

function sourceName(value: Localized, lang: Language): string {
  return lang === 'zh' ? value.zh : value.en
}

function formatPublished(value: Localized, lang: Language): string {
  if (lang === 'zh') return value.zh
  if (lang === 'en') return value.en
  const months: Record<string, string> = {
    Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06',
    Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12',
  }
  let result = value.en.replace(
    /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{1,2})(?:,\s*(\d{4}))?/g,
    (_match, month: string, day: string, year: string | undefined) => formatDate(
      `${year ?? '2026'}-${months[month]}-${day.padStart(2, '0')}`,
      lang,
      Boolean(year),
    ),
  )
  for (const label of ['Page dated', 'Created', 'Updated', 'Updates dynamically']) {
    result = result.replace(label, tx(label, lang))
  }
  return result
}

function pageTitle(page: BookPage, lang: Language): string {
  const t = ui[lang]
  if (page.kind === 'summary') return t.summaryTitle
  if (page.kind === 'rule') return t.generalRuleTitle
  if (page.kind === 'prayer') return t.prayerTitle
  if (page.kind === 'track') return `${tr(page.item.age, lang)} · ${tr(page.item.venue, lang)}`
  return tr(page.item.title, lang)
}

function pageAnchor(page: BookPage) {
  return page.kind === 'fact' && page.context === 'timeline' ? `node-${page.item.id}` : `page-${page.id}`
}

function initialPageFromHash() {
  const hash = window.location.hash.slice(1)
  if (!hash || hash === 'archive') return 0
  if (hash === 'case-book') return 0
  return Math.max(0, bookPages.findIndex((page) => pageAnchor(page) === hash))
}

function SourceBadge({ category, lang }: { category: SourceCategory; lang: Language }) {
  const t = ui[lang]
  return <span className={`source-badge source-${category}`}><span aria-hidden="true" />{t[categoryKey[category]]}</span>
}

function FactMeta({ item, lang }: { item: FactItem; lang: Language }) {
  const t = ui[lang]
  return (
    <div className="fact-meta">
      <SourceBadge category={item.category} lang={lang} />
      <a href={item.source.url} target="_blank" rel="noreferrer" className="source-link">
        {sourceName(item.source.name, lang)}<ExternalLink size={13} aria-hidden="true" />
      </a>
      <span><b>{t.published}</b>{formatPublished(item.source.published, lang)}</span>
      <span><b>{t.reviewed}</b>{formatDate(item.verified, lang)}</span>
    </div>
  )
}


function StreamVideo({ item, lang }: { item: VideoItem; lang: Language }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [unavailable, setUnavailable] = useState(false)
  const t = ui[lang]

  useEffect(() => {
    const videoNode = videoRef.current
    if (!videoNode) return
    const video: HTMLVideoElement = videoNode
    let hls: Hls | null = null
    let cancelled = false

    async function attachStream() {
      if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = item.streamUrl
        return
      }
      try {
        const { default: HlsPlayer } = await import('hls.js/light')
        if (cancelled) return
        if (!HlsPlayer.isSupported()) {
          setUnavailable(true)
          return
        }
        const player = new HlsPlayer({ enableWorker: true, maxBufferLength: 30 })
        hls = player
        player.loadSource(item.streamUrl)
        player.attachMedia(video)
        player.on(HlsPlayer.Events.ERROR, (_event, data) => {
          if (data.fatal) setUnavailable(true)
        })
      } catch {
        if (!cancelled) setUnavailable(true)
      }
    }

    void attachStream()
    return () => {
      cancelled = true
      hls?.destroy()
      video.pause()
      video.removeAttribute('src')
    }
  }, [item.streamUrl])

  if (unavailable) return <div className="video-unavailable" role="alert">{t.videoUnavailable}</div>
  return (
    <video
      ref={videoRef}
      controls
      autoPlay
      playsInline
      preload="metadata"
      poster={item.poster}
      aria-label={tr(item.title, lang)}
      onCanPlay={(event) => { void event.currentTarget.play().catch(() => undefined) }}
      onError={() => setUnavailable(true)}
    />
  )
}

function EditorialImage({ image, lang }: { image: PageImage; lang: Language }) {
  return (
    <figure className="editorial-image">
      <img src={image.src} alt={tr(image.alt, lang)} draggable={false} loading="lazy" />
      <figcaption>{tr(image.caption, lang)}</figcaption>
    </figure>
  )
}

function PageSurface({
  page,
  index,
  surfaceId,
  lang,
  interactive,
  copied,
  activeVideo,
  candle,
  onCopy,
  onPlay,
  onCloseVideo,
  onSelectPrayer,
  onToggleCandle,
  onOpenCatalog,
  onNext,
}: {
  page: BookPage
  index: number
  surfaceId: string
  lang: Language
  interactive: boolean
  copied: boolean
  activeVideo: string | null
  candle: CandleState
  onCopy: (page: BookPage) => void
  onPlay: (id: string) => void
  onCloseVideo: () => void
  onSelectPrayer: (index: number) => void
  onToggleCandle: () => void
  onOpenCatalog: () => void
  onNext: () => void
}) {
  const t = ui[lang]
  const titleId = `paper-title-${surfaceId}-${index}`
  return (
    <article
      className={`paper-page paper-${page.kind}`}
      id={interactive ? pageAnchor(page) : undefined}
      aria-hidden={!interactive}
      inert={!interactive}
      aria-labelledby={titleId}
    >
      <header className="paper-header">
        <span>{t.chapterLabels[page.chapter]}</span>
        <span>{String(index + 1).padStart(2, '0')} / {String(bookPages.length).padStart(2, '0')}</span>
      </header>

      <div className="paper-body">
        {page.kind === 'summary' && (
          <div className="memorial-layout">
            <figure className="memorial-portrait">
              <img
                src="/images/liang-jiecai.webp"
                alt={t.memorialPhotoAlt}
                draggable={false}
                loading="eager"
                fetchPriority="high"
              />
              <figcaption>
                <span>{t.memorialPhotoCaption}</span>
                <a href={sources.rfiPortrait.url} target="_blank" rel="noreferrer">
                  {t.photoCredit}：{sourceName(sources.rfiPortrait.name, lang)} · {formatPublished(sources.rfiPortrait.published, lang)}<ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
            <div className="memorial-copy">
              <p className="paper-kicker">{t.memorialKicker}</p>
              <h1 id={titleId}>{t.summaryTitle}</h1>
              <p className="memorial-name">
                {lang === 'zh' ? '梁杰财' : 'Jacky Jie Cai Liang'}
                <span>{lang === 'zh' ? 'JACKY JIE CAI LIANG · 42岁' : `梁杰财 · ${tx('AGE 42', lang)}`}</span>
              </p>
              <p className="paper-lead">{t.memorialText}</p>
              <p className="memorial-wish">{t.memorialWish}</p>
              <div className="memorial-actions">
                <button type="button" className="primary-link" onClick={onNext}>
                  {t.beginReading}<ArrowRight size={16} aria-hidden="true" />
                </button>
                <button type="button" className="paper-action memorial-catalog-button" onClick={onOpenCatalog}>
                  <Menu size={15} aria-hidden="true" />{t.viewCatalog}
                </button>
              </div>
              <p className="small-note">{t.readingGuide}</p>
            </div>
          </div>
        )}

        {page.kind === 'fact' && (
          <>
            <div className="paper-label-row">
              <span className="paper-kicker">{page.context === 'latest' ? t.latestLabel : page.context === 'timeline' ? t.timelineLabel : t.questionLabel}</span>
              <time dateTime={page.item.date}>{formatDate(page.item.date, lang)}</time>
            </div>
            <h2 id={titleId}>{tr(page.item.title, lang)}</h2>
            <p className="paper-lead">{tr(page.item.summary, lang)}</p>
            {pageImages[page.id] && <EditorialImage image={pageImages[page.id]} lang={lang} />}
            <FactMeta item={page.item} lang={lang} />
            {page.context === 'timeline' && (
              <button type="button" className="paper-action" onClick={() => onCopy(page)} aria-live="polite">
                {copied ? <Check size={15} /> : <Link2 size={15} />}{copied ? t.copiedNode : t.copyNode}
              </button>
            )}
          </>
        )}

        {page.kind === 'video' && (
          <>
            <p className="paper-kicker">{tr(page.item.eyebrow, lang)}</p>
            <h2 id={titleId}>{tr(page.item.title, lang)}</h2>
            <p>{tr(page.item.summary, lang)}</p>
            <div className="book-video-frame">
              {activeVideo === page.item.id ? (
                <StreamVideo item={page.item} lang={lang} />
              ) : (
                <button type="button" className="video-poster" onClick={() => onPlay(page.item.id)} aria-label={`${t.playVideo}: ${tr(page.item.title, lang)}`}>
                  <img src={page.item.poster} alt="" draggable={false} />
                  <span className="video-play"><Play size={17} fill="currentColor" />{t.playVideo}</span>
                </button>
              )}
            </div>
            <p className="small-note">{t.sourceNote}</p>
            <div className="video-source-row">
              <a className="text-link" href={page.item.source.url} target="_blank" rel="noreferrer">
                {sourceName(page.item.source.name, lang)}<ArrowUpRight size={14} />
              </a>
              <span>{formatPublished(page.item.source.published, lang)} · {t.reviewed} {formatDate(page.item.verified, lang)}</span>
              {activeVideo === page.item.id && <button type="button" className="paper-action" onClick={onCloseVideo}><X size={14} />{t.closeVideo}</button>}
            </div>
          </>
        )}

        {page.kind === 'track' && (
          <>
            <p className="paper-kicker">{t.processLabel}</p>
            <span className="track-age">{tr(page.item.age, lang)}</span>
            <h2 id={titleId}>{tr(page.item.venue, lang)}</h2>
            <p className="track-now">{tr(page.item.now, lang)}</p>
            <p className="paper-lead">{tr(page.item.body, lang)}</p>
            <div className="inclusion-note"><Scale size={20} /><div><strong>{t.processNote}</strong><p>{tr(page.item.note, lang)}</p></div></div>
            <div className="fact-meta">
              <SourceBadge category={page.item.category} lang={lang} />
              <a className="source-link" href={page.item.source.url} target="_blank" rel="noreferrer">{sourceName(page.item.source.name, lang)}<ExternalLink size={13} /></a>
              <span><b>{t.published}</b>{formatPublished(page.item.source.published, lang)}</span>
              <span><b>{t.reviewed}</b>{formatDate(VERIFIED_DATE, lang)}</span>
            </div>
          </>
        )}

        {page.kind === 'rule' && (
          <>
            <p className="paper-kicker">{t.generalRule}</p>
            <Scale className="page-icon" size={32} aria-hidden="true" />
            <h2 id={titleId}>{t.generalRuleTitle}</h2>
            <p className="paper-lead">{t.generalRuleBody}</p>
            <div className="rule-links">
              <a className="text-link" href={sources.nyCourts.url} target="_blank" rel="noreferrer">{t.officialGuide}<ArrowUpRight size={14} /></a>
              <a className="text-link" href={sources.nyChildren.url} target="_blank" rel="noreferrer">{tr(sources.nyChildren.title, lang)}<ArrowUpRight size={14} /></a>
            </div>
            <p className="small-note">{formatPublished(sources.nyCourts.published, lang)} / {formatPublished(sources.nyChildren.published, lang)} · {t.reviewed} {formatDate(VERIFIED_DATE, lang)}</p>
            <div className="inclusion-note"><ShieldCheck size={20} /><div><strong>{t.noIdentity}</strong></div></div>
          </>
        )}

        {page.kind === 'source' && (() => {
          const Icon = archiveIcons[page.item.format]
          const sourceIndex = sourceArchive.findIndex((item) => item.id === page.item.id) + 1
          return (
            <>
              <div className="paper-label-row">
                <span className={`archive-format archive-${page.item.format}`}><Icon size={15} />{t.archiveFormats[page.item.format]}</span>
                <span className="paper-kicker">{String(sourceIndex).padStart(2, '0')} / {sourceArchive.length}</span>
              </div>
              <h2 id={titleId}>{tr(page.item.title, lang)}</h2>
              <p className="paper-lead">{tr(page.item.summary, lang)}</p>
              {page.item.note && <p className="archive-note">{tr(page.item.note, lang)}</p>}
              {pageImages[page.id] && <EditorialImage image={pageImages[page.id]} lang={lang} />}
              <div className="source-record">
                <SourceBadge category={page.item.category} lang={lang} />
                <strong>{sourceName(page.item.source.name, lang)}</strong>
                <span>{t.published} · {formatPublished(page.item.source.published, lang)}</span>
                <span>{t.reviewed} · {formatDate(page.item.verified, lang)}</span>
              </div>
              <a className="primary-link" href={page.item.source.url} target="_blank" rel="noreferrer">
                {t.openOriginal}<ArrowUpRight size={16} />
              </a>
            </>
          )
        })()}

        {page.kind === 'prayer' && (
          <div className="prayer-layout">
            <p className="paper-kicker">{t.prayerKicker}</p>
            <h2 id={titleId}>{t.prayerTitle}</h2>
            <p className="paper-lead">{t.prayerDeck}</p>
            <div className={`candle-scene${candle.lit ? ' is-lit' : ''}`}>
              <div className="candle-halo" aria-hidden="true" />
              <button
                type="button"
                className="candle-button"
                onClick={onToggleCandle}
                aria-pressed={candle.lit}
                aria-label={`${candle.lit ? t.extinguishCandle : t.lightCandle}: ${t.prayerIntentions[candle.intention]}`}
              >
                <span className="candle-flame" aria-hidden="true" />
                <span className="candle-wick" aria-hidden="true" />
                <span className="candle-wax" aria-hidden="true"><i /></span>
                <span className="candle-action">{candle.lit ? t.extinguishCandle : t.lightCandle}</span>
              </button>
            </div>
            <div className="prayer-intentions" role="group" aria-label={t.choosePrayer}>
              <span>{t.choosePrayer}</span>
              <div>
                {t.prayerIntentions.map((intention, index) => (
                  <button
                    type="button"
                    key={intention}
                    className={candle.intention === index ? 'is-selected' : ''}
                    aria-pressed={candle.intention === index}
                    onClick={() => onSelectPrayer(index)}
                  >
                    <Flame size={14} aria-hidden="true" />{intention}
                  </button>
                ))}
              </div>
            </div>
            <p className="prayer-status" role="status">
              {candle.lit ? `${t.candleLitMessage}：“${t.prayerIntentions[candle.intention]}”` : t.prayerClosing}
            </p>
            <p className="small-note">{t.candleLocal}</p>
          </div>
        )}
      </div>
      <footer className="paper-footer"><span>{t.brandEn}</span><span>{String(index + 1).padStart(2, '0')}</span></footer>
    </article>
  )
}

function LanguageSwitcher({
  lang,
  onChange,
  variant,
}: {
  lang: Language
  onChange: (language: Language) => void
  variant: 'shelf' | 'reader'
}) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const t = ui[lang]
  const current = languageOptions.find((option) => option.code === lang) ?? languageOptions[0]

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    rootRef.current?.querySelector<HTMLButtonElement>('.language-options .is-selected')?.focus()
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div className={`language-switcher language-switcher-${variant}`} ref={rootRef}>
      <button
        ref={triggerRef}
        type="button"
        className={`${variant === 'reader' ? 'tool-button' : 'language-button'} language-trigger`}
        onClick={() => setOpen((value) => !value)}
        aria-label={t.languageLabel}
        aria-expanded={open}
        aria-controls={`language-menu-${variant}`}
        aria-haspopup="dialog"
      >
        <Languages size={16} aria-hidden="true" />
        <span className="current-language">{current.label}</span>
        <ChevronDown size={13} className={open ? 'is-open' : ''} aria-hidden="true" />
      </button>
      {open && (
        <div className="language-menu" id={`language-menu-${variant}`} role="dialog" aria-label={t.languageLabel}>
          <div className="language-menu-heading">
            <strong>{t.language}</strong>
            <span>{languageOptions.length}</span>
          </div>
          <div className="language-options">
            {languageOptions.map((option) => (
              <button
                type="button"
                key={option.code}
                lang={option.code}
                dir={rtlLanguages.has(option.code) ? 'rtl' : 'ltr'}
                className={option.code === lang ? 'is-selected' : ''}
                aria-pressed={option.code === lang}
                onClick={() => {
                  onChange(option.code)
                  setOpen(false)
                  triggerRef.current?.focus()
                }}
              >
                <span>{option.label}</span>
                <small>{option.code.toUpperCase()}</small>
                {option.code === lang && <Check size={14} aria-hidden="true" />}
              </button>
            ))}
          </div>
          <p>{t.translationNote}</p>
        </div>
      )}
    </div>
  )
}

function ArchiveShelf({ lang, soundOn, onLanguageChange, onSound, onOpen }: { lang: Language; soundOn: boolean; onLanguageChange: (language: Language) => void; onSound: () => void; onOpen: () => void }) {
  const t = ui[lang]
  return (
    <div className="shelf-room">
      <header className="shelf-header">
        <a className="archive-brand" href="#archive"><LibraryBig size={22} /><span><strong>{t.brand}</strong><small>{t.brandEn}</small></span></a>
        <div>
          <span>{t.independent}</span>
          <button type="button" className="language-button sound-toggle" onClick={onSound} aria-label={soundOn ? t.soundEnabled : t.soundMuted} aria-pressed={soundOn}>
            {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}<span className="sound-label">{soundOn ? t.soundOn : t.soundOff}</span>
          </button>
          <LanguageSwitcher lang={lang} onChange={onLanguageChange} variant="shelf" />
        </div>
      </header>
      <main className="shelf-main">
        <div className="shelf-intro">
          <p className="shelf-kicker">{t.shelfKicker}</p>
          <h1>{t.shelfTitle}</h1>
          <p>{t.shelfDeck}</p>
        </div>
        <div className="shelf-scene" aria-label={lang === 'zh' ? '档案书架' : tx('Archive bookshelf', lang)}>
          <div className="archive-box box-left" aria-hidden="true"><span>PUBLIC RECORD</span><strong>NYC</strong><small>READING ROOM · 2026</small></div>
          <button type="button" className="case-book" onClick={onOpen} aria-label={`${t.openCase}: ${t.coverTitle}`}>
            <span className="book-spine" aria-hidden="true" />
            <span className="cover-rule" aria-hidden="true" />
            <span className="cover-kicker">{t.coverMeta}</span>
            <strong>{t.coverTitle}</strong>
            <span className="cover-subtitle">{t.coverSubtitle}</span>
            <span className="cover-open"><BookOpen size={17} />{t.openCase}<ArrowRight size={16} /></span>
          </button>
          <div className="archive-box box-right" aria-hidden="true"><span>CATALOGUE</span><strong>001</strong><small>VERIFIED · {VERIFIED_DATE}</small></div>
          <div className="wood-shelf" aria-hidden="true"><span /></div>
        </div>
      </main>
      <footer className="shelf-footer"><span>{t.footerLine}</span><span>{t.reviewed} · {formatDate(VERIFIED_DATE, lang)}</span></footer>
    </div>
  )
}


function isInteractiveTarget(target: EventTarget | null) {
  return target instanceof Element && Boolean(target.closest('a, button, input, select, textarea, video, [contenteditable="true"]'))
}

function isKeyboardInputTarget(target: EventTarget | null) {
  return target instanceof Element && Boolean(target.closest('input, select, textarea, video, [contenteditable="true"], .language-menu'))
}

type TurnState = {
  direction: 'next' | 'previous'
  from: number
  to: number
  key: number
  startAngle?: number
}

type DragState = TurnState & { progress: number }

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem('way-home-language')
      return isLanguage(saved) ? saved : 'zh'
    } catch {
      return 'zh'
    }
  })
  const [isOpen, setIsOpen] = useState(() => {
    const hash = window.location.hash.slice(1)
    return Boolean(hash && hash !== 'archive')
  })
  const [pageIndex, setPageIndex] = useState(initialPageFromHash)
  const [turn, setTurn] = useState<TurnState | null>(null)
  const [drag, setDrag] = useState<DragState | null>(null)
  const [catalogOpen, setCatalogOpen] = useState(false)
  const [activeVideo, setActiveVideo] = useState<string | null>(null)
  const [copied, setCopied] = useState<string | null>(null)
  const [exported, setExported] = useState(false)
  const [soundOn, setSoundOn] = useState(false)
  const [candle, setCandle] = useState<CandleState>(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem('way-home-candle') || '{}') as Partial<CandleState>
      return {
        lit: Boolean(saved.lit),
        intention: typeof saved.intention === 'number' && saved.intention >= 0 && saved.intention < 4 ? saved.intention : 0,
      }
    } catch {
      return { lit: false, intention: 0 }
    }
  })
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const dragStart = useRef<{ x: number; y: number; pointerId: number } | null>(null)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const turnKey = useRef(0)
  const audioTouched = useRef(false)
  const musicRef = useRef<HTMLAudioElement>(null)
  const turnSoundRef = useRef<HTMLAudioElement>(null)
  const candleSoundRef = useRef<HTMLAudioElement>(null)
  const feedbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const t = ui[lang]
  const currentPage = bookPages[pageIndex]

  const chapterGroups = useMemo(() => chapters.map((chapter) => ({
    chapter,
    indexes: bookPages.flatMap((page, index) => page.chapter === chapter ? [index] : []),
  })), [])

  const pageOptions = useMemo(() => bookPages.map((page, index) => ({
    index,
    label: `${String(index + 1).padStart(2, '0')} · ${pageTitle(page, lang)}`,
  })), [lang])

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang
    document.documentElement.dir = rtlLanguages.has(lang) ? 'rtl' : 'ltr'
    document.title = t.title
    try {
      window.localStorage.setItem('way-home-language', lang)
    } catch {
      // Language persistence is optional when browser storage is unavailable.
    }
  }, [lang, t.title])

  useEffect(() => {
    try {
      window.localStorage.setItem('way-home-candle', JSON.stringify(candle))
    } catch {
      // The prayer interaction still works when browser storage is unavailable.
    }
  }, [candle])

  useEffect(() => {
    if (!soundOn) return
    const music = musicRef.current
    if (music?.paused) {
      music.volume = 0.24
      void music.play().catch(() => setSoundOn(false))
    }
  }, [isOpen, soundOn])

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const hash = isOpen ? pageAnchor(bookPages[pageIndex]) : 'archive'
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#${hash}`)
  }, [isOpen, pageIndex])

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.slice(1)
      setTurn(null)
      setDrag(null)
      setActiveVideo(null)
      setCatalogOpen(false)
      if (!hash || hash === 'archive') {
        setIsOpen(false)
        return
      }
      setIsOpen(true)
      const target = bookPages.findIndex((page) => pageAnchor(page) === hash)
      setPageIndex(target >= 0 ? target : 0)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => () => {
    if (feedbackTimer.current) clearTimeout(feedbackTimer.current)
  }, [])

  const enableAudio = useCallback(() => {
    setSoundOn(true)
    const music = musicRef.current
    if (music) {
      music.volume = 0.24
      void music.play().catch(() => setSoundOn(false))
    }
  }, [])

  const playEffect = useCallback((effect: 'turn' | 'candle') => {
    if (!soundOn) return
    const audio = effect === 'turn' ? turnSoundRef.current : candleSoundRef.current
    if (!audio) return
    audio.currentTime = 0
    audio.volume = effect === 'turn' ? 0.55 : 0.42
    void audio.play().catch(() => undefined)
  }, [soundOn])

  const goToPage = useCallback((target: number, startAngle?: number) => {
    if (turn || target < 0 || target >= bookPages.length || target === pageIndex) return
    setActiveVideo(null)
    setCatalogOpen(false)
    setCopied(null)
    setDrag(null)
    playEffect('turn')
    if (reducedMotion) {
      setPageIndex(target)
      return
    }
    turnKey.current += 1
    setTurn({
      direction: target > pageIndex ? 'next' : 'previous',
      from: pageIndex,
      to: target,
      key: turnKey.current,
      ...(startAngle === undefined ? {} : { startAngle }),
    })
  }, [pageIndex, playEffect, reducedMotion, turn])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (catalogOpen) setCatalogOpen(false)
        else if (activeVideo) setActiveVideo(null)
        return
      }
      if (isKeyboardInputTarget(event.target) || event.altKey || event.ctrlKey || event.metaKey) return
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        goToPage(pageIndex + 1)
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goToPage(pageIndex - 1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeVideo, catalogOpen, goToPage, isOpen, pageIndex])

  function toggleSound() {
    audioTouched.current = true
    if (soundOn) {
      musicRef.current?.pause()
      setSoundOn(false)
    } else {
      enableAudio()
    }
  }

  function openBook() {
    if (!audioTouched.current) {
      audioTouched.current = true
      enableAudio()
    }
    setIsOpen(true)
  }

  function closeBook() {
    setTurn(null)
    setDrag(null)
    setActiveVideo(null)
    setCatalogOpen(false)
    setIsOpen(false)
  }

  function selectPrayer(intention: number) {
    setCandle((current) => ({ ...current, intention }))
  }

  function toggleCandle() {
    if (!candle.lit) playEffect('candle')
    setCandle((current) => ({ ...current, lit: !current.lit }))
  }

  async function copyPageLink(page: BookPage) {
    const url = `${window.location.origin}${window.location.pathname}${window.location.search}#${pageAnchor(page)}`
    let success = false
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(url)
        success = true
      } catch {
        success = false
      }
    }
    if (!success) {
      const field = document.createElement('textarea')
      field.value = url
      field.setAttribute('readonly', '')
      field.style.position = 'fixed'
      field.style.opacity = '0'
      document.body.appendChild(field)
      field.select()
      try {
        success = document.execCommand('copy')
      } catch {
        success = false
      }
      field.remove()
    }
    if (!success) {
      window.prompt(lang === 'zh' ? '请手动复制本页链接' : tx('Copy this page link', lang), url)
      return
    }
    setCopied(page.id)
    if (feedbackTimer.current) clearTimeout(feedbackTimer.current)
    feedbackTimer.current = setTimeout(() => setCopied(null), 1800)
  }

  function exportTimeline() {
    const headers = lang === 'zh'
      ? ['日期', '标题', '摘要', '来源分级', '发布方', '来源标题', '发布日期', '最近核验', '原始链接']
      : ['Date', 'Title', 'Summary', 'Source category', 'Publisher', 'Source title', 'Published', 'Last reviewed', 'Original URL']
        .map((header) => tx(header, lang))
    const rows = timeline.map((item) => [
      item.date,
      tr(item.title, lang),
      tr(item.summary, lang),
      t[categoryKey[item.category]],
      sourceName(item.source.name, lang),
      tr(item.source.title, lang),
      formatPublished(item.source.published, lang),
      item.verified,
      item.source.url,
    ])
    const escapeCell = (value: string) => `"${value.replaceAll('"', '""')}"`
    const csv = `\uFEFF${[headers, ...rows].map((row) => row.map(escapeCell).join(',')).join('\r\n')}`
    const blobUrl = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = blobUrl
    link.download = `${lang === 'zh' ? '梁杰财案时间线' : 'liang-case-timeline'}-${VERIFIED_DATE}.csv`
    document.body.appendChild(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 0)
    setExported(true)
    if (feedbackTimer.current) clearTimeout(feedbackTimer.current)
    feedbackTimer.current = setTimeout(() => setExported(false), 1800)
  }

  function renderSurface(page: BookPage, index: number, surfaceId: string, interactive: boolean) {
    return (
      <PageSurface
        page={page}
        index={index}
        surfaceId={surfaceId}
        lang={lang}
        interactive={interactive}
        copied={copied === page.id}
        activeVideo={interactive ? activeVideo : null}
        candle={candle}
        onCopy={(target) => { void copyPageLink(target) }}
        onPlay={setActiveVideo}
        onCloseVideo={() => setActiveVideo(null)}
        onSelectPrayer={selectPrayer}
        onToggleCandle={toggleCandle}
        onOpenCatalog={() => setCatalogOpen(true)}
        onNext={() => goToPage(pageIndex + 1)}
      />
    )
  }

  const audioElements = (
    <>
      <audio ref={musicRef} data-sound="music" src="/audio/archive-ambient.mp3" loop preload="auto" aria-hidden="true" />
      <audio ref={turnSoundRef} data-sound="turn" src="/audio/page-turn.mp3" preload="auto" aria-hidden="true" />
      <audio ref={candleSoundRef} data-sound="candle" src="/audio/candle.mp3" preload="auto" aria-hidden="true" />
    </>
  )

  if (!isOpen) return <><ArchiveShelf lang={lang} soundOn={soundOn} onLanguageChange={setLang} onSound={toggleSound} onOpen={openBook} />{audioElements}</>

  const activeLeaf = turn ?? drag
  const baseIndex = activeLeaf ? activeLeaf.to : pageIndex
  const frontIndex = activeLeaf?.direction === 'previous' ? activeLeaf.to : activeLeaf?.from
  const backIndex = activeLeaf?.direction === 'previous' ? activeLeaf.from : activeLeaf?.to
  const dragAngle = drag ? (drag.direction === 'next' ? -165 * drag.progress : -180 + 165 * drag.progress) : 0
  const leafStyle: CSSProperties | undefined = drag
    ? { transform: `rotateY(${dragAngle}deg)` }
    : turn?.startAngle !== undefined
      ? { '--turn-start': `${turn.startAngle}deg` } as CSSProperties
      : undefined

  return (
    <div className="reader-shell">
      <header className="reader-header">
        <a className="archive-brand" href="#archive" onClick={(event) => { event.preventDefault(); closeBook() }}>
          <LibraryBig size={22} aria-hidden="true" />
          <span><strong>{t.brand}</strong><small>{t.brandEn}</small></span>
        </a>
        <div className="reader-header-actions">
          <span className="reader-independent">{t.independent}</span>
          <button type="button" className="tool-button sound-toggle" onClick={toggleSound} aria-label={soundOn ? t.soundEnabled : t.soundMuted} aria-pressed={soundOn}>
            {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}<span>{soundOn ? t.soundOn : t.soundOff}</span>
          </button>
          <button type="button" className="tool-button" onClick={exportTimeline}>
            {exported ? <Check size={16} aria-hidden="true" /> : <Download size={16} aria-hidden="true" />}
            <span>{exported ? t.exported : t.exportTimeline}</span>
          </button>
          <LanguageSwitcher lang={lang} onChange={setLang} variant="reader" />
        </div>
      </header>

      <div className="reader-toolbar">
        <button type="button" className="shelf-return" onClick={closeBook}><ArrowLeft size={16} />{t.backShelf}</button>
        <button type="button" className="catalog-toggle" onClick={() => setCatalogOpen(true)} aria-expanded={catalogOpen} aria-controls="book-catalog">
          <Menu size={17} />{t.catalogMobile}
        </button>
        <div className="reader-position" aria-live="polite">
          <span>{t.chapterLabels[currentPage.chapter]}</span>
          <strong>{String(pageIndex + 1).padStart(2, '0')} <i>/</i> {bookPages.length}</strong>
        </div>
      </div>

      <main className="reader-main">
        {catalogOpen && <button type="button" className="catalog-backdrop" aria-label={t.closeCatalog} onClick={() => setCatalogOpen(false)} />}
        <aside id="book-catalog" className={`book-catalog${catalogOpen ? ' is-open' : ''}`} aria-label={t.catalog}>
          <div className="catalog-heading">
            <div><span>{t.coverMeta}</span><h2>{t.catalog}</h2></div>
            <button type="button" className="catalog-close" onClick={() => setCatalogOpen(false)} aria-label={t.closeCatalog}><X size={18} /></button>
          </div>
          <nav className="chapter-nav">
            {chapterGroups.map(({ chapter, indexes }) => (
              <button
                type="button"
                key={chapter}
                className={currentPage.chapter === chapter ? 'is-current' : ''}
                onClick={() => { setCatalogOpen(false); goToPage(indexes[0]) }}
                aria-current={currentPage.chapter === chapter ? 'location' : undefined}
              >
                <span>{t.chapterLabels[chapter]}</span>
                <small>{String(indexes[0] + 1).padStart(2, '0')}—{String(indexes[indexes.length - 1] + 1).padStart(2, '0')}</small>
              </button>
            ))}
          </nav>
          <div className="catalog-colophon">
            <FileText size={17} aria-hidden="true" />
            <p>{t.coverTitle}<span>{bookPages.length} {t.page} · {sourceArchive.length} {t.sourceCount}</span></p>
          </div>
        </aside>

        <section className="reading-room" aria-label={t.coverTitle}>
          <div
            className={`book-stage${drag ? ' is-dragging' : ''}`}
            onPointerDown={(event) => {
              if (event.pointerType !== 'mouse' || isInteractiveTarget(event.target) || turn || event.button !== 0) return
              event.preventDefault()
              event.currentTarget.setPointerCapture(event.pointerId)
              dragStart.current = { x: event.clientX, y: event.clientY, pointerId: event.pointerId }
            }}
            onPointerMove={(event) => {
              const start = dragStart.current
              if (!start || start.pointerId !== event.pointerId || turn) return
              const dx = event.clientX - start.x
              const dy = event.clientY - start.y
              if (event.pointerType !== 'mouse' && Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) {
                dragStart.current = null
                setDrag(null)
                return
              }
              if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) {
                setDrag(null)
                return
              }
              const target = pageIndex + (dx < 0 ? 1 : -1)
              if (target < 0 || target >= bookPages.length) {
                setDrag(null)
                return
              }
              setDrag({
                direction: dx < 0 ? 'next' : 'previous',
                from: pageIndex,
                to: target,
                key: 0,
                progress: Math.min(Math.abs(dx) / 220, 0.88),
              })
            }}
            onPointerUp={(event) => {
              const start = dragStart.current
              dragStart.current = null
              if (!start || start.pointerId !== event.pointerId) return
              const dx = event.clientX - start.x
              const dy = event.clientY - start.y
              const currentDrag = drag
              setDrag(null)
              if (currentDrag && Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.15) {
                goToPage(currentDrag.to, dragAngle)
              }
            }}
            onPointerCancel={() => { dragStart.current = null; setDrag(null) }}
            onTouchStart={(event) => {
              if (isInteractiveTarget(event.target) || event.touches.length !== 1) return
              touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }
            }}
            onTouchEnd={(event) => {
              const start = touchStart.current
              touchStart.current = null
              if (!start || isInteractiveTarget(event.target)) return
              const touch = event.changedTouches[0]
              const dx = touch.clientX - start.x
              const dy = touch.clientY - start.y
              if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.25) {
                goToPage(pageIndex + (dx < 0 ? 1 : -1))
              }
            }}
          >
            <div className={`book-spread${turn ? ` is-turning turn-${turn.direction}` : ''}${drag ? ' is-dragging' : ''}`} aria-busy={Boolean(turn || drag)}>
              <div className="page-stack" aria-hidden="true" />
              <div className="book-slot">
                {renderSurface(bookPages[baseIndex], baseIndex, 'base', !activeLeaf)}
                {activeLeaf && frontIndex !== undefined && backIndex !== undefined && (
                  <div
                    key={activeLeaf.key}
                    className={`book-leaf ${drag ? 'leaf-drag' : `leaf-${activeLeaf.direction}`}`}
                    style={leafStyle}
                    onAnimationEnd={(event) => {
                      if (!turn || event.target !== event.currentTarget) return
                      setPageIndex(turn.to)
                      setTurn(null)
                    }}
                  >
                    <div className="leaf-face leaf-front">{renderSurface(bookPages[frontIndex], frontIndex, `front-${activeLeaf.key}`, false)}</div>
                    <div className="leaf-face leaf-back">{renderSurface(bookPages[backIndex], backIndex, `back-${activeLeaf.key}`, false)}</div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <nav className="page-controls" aria-label={lang === 'zh' ? '案卷翻页' : tx('Volume pagination', lang)}>
            <button type="button" className="page-arrow" onClick={() => goToPage(pageIndex - 1)} disabled={pageIndex === 0 || Boolean(turn || drag)}>
              <ArrowLeft size={18} /><span>{t.previous}</span>
            </button>
            <label className="page-jump">
              <span>{t.jumpTo}</span>
              <select value={pageIndex} onChange={(event) => goToPage(Number(event.target.value))} disabled={Boolean(turn || drag)}>
                {pageOptions.map((option) => <option key={bookPages[option.index].id} value={option.index}>{option.label}</option>)}
              </select>
            </label>
            <button type="button" className="page-arrow page-next" onClick={() => goToPage(pageIndex + 1)} disabled={pageIndex === bookPages.length - 1 || Boolean(turn || drag)}>
              <span>{t.next}</span><ArrowRight size={18} />
            </button>
          </nav>
        </section>
      </main>
      <footer className="reader-footer"><span>{t.disclaimer}</span><span>{t.reviewed} · {formatDate(VERIFIED_DATE, lang)}</span></footer>
      {audioElements}
    </div>
  )
}
