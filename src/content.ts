export type Language =
  | 'zh' | 'en' | 'ar' | 'bn' | 'de' | 'es' | 'fr' | 'hi' | 'id' | 'it' | 'ja'
  | 'ko' | 'ms' | 'nl' | 'pl' | 'pt' | 'ru' | 'sw' | 'th' | 'tr' | 'ur' | 'vi'
export type Localized = { zh: string; en: string }
export type SourceCategory = 'official' | 'media' | 'statement'
export type TimelineType = 'all' | 'incident' | 'judicial' | 'community'
export type ArchiveFormat = 'report' | 'video' | 'interview' | 'family' | 'donation' | 'official'
export type ArchiveFilter = 'all' | ArchiveFormat

export interface Source {
  name: Localized
  title: Localized
  url: string
  published: Localized
}

export interface FactItem {
  id: string
  date: string
  type: Exclude<TimelineType, 'all'>
  title: Localized
  summary: Localized
  source: Source
  category: SourceCategory
  verified: string
}

export interface ArchiveItem {
  id: string
  format: ArchiveFormat
  title: Localized
  summary: Localized
  source: Source
  category: SourceCategory
  verified: string
  note?: Localized
}

export interface VideoItem {
  id: string
  eyebrow: Localized
  title: Localized
  summary: Localized
  source: Source
  poster: string
  streamUrl: string
  verified: string
}

export const VERIFIED_DATE = '2026-12-10'

export const sources = {
  rfiPortrait: {
    name: { zh: '法国国际广播电台（RFI）', en: 'Radio France Internationale (RFI)' },
    title: {
      zh: '纽约华裔厨师梁杰财案报道所用生前照片',
      en: 'Photograph of Liang published with RFI’s report on the case',
    },
    url: 'https://www.rfi.fr/cn/%E4%B8%AD%E5%9B%BD/20261208-%E7%BA%BD%E7%BA%A6%E5%8D%8E%E8%A3%94%E5%8E%A8%E5%B8%88%E6%A2%81%E6%9D%B0%E8%B4%A2%E9%81%AD3%E9%9D%92%E5%B0%91%E5%B9%B4%E5%9B%B4%E6%AE%B4%E8%BA%AB%E4%BA%A1-%E8%AD%A6%E6%96%B9%E5%A2%9E%E6%B4%BE%E7%99%BE%E4%BA%BA%E5%B7%A1%E9%80%BB',
    published: { zh: '2026-12-08', en: 'Dec 8, 2026' },
  },
  apAttack: {
    name: { zh: '美联社', en: 'Associated Press' },
    title: {
      zh: '中国移民厨师在纽约地铁遇袭后去世',
      en: 'A Chinese immigrant chef dies after an NYC subway attack',
    },
    url: 'https://apnews.com/article/new-york-subway-attack-charges-death-f436c9c9b65d2c1e8428286f1fcf9c81',
    published: { zh: '2026-12-05', en: 'Dec 5, 2026' },
  },
  daStatement: {
    name: { zh: '布鲁克林地区检察官办公室', en: 'Brooklyn District Attorney’s Office' },
    title: {
      zh: '关于梁杰财去世的检方声明',
      en: 'Statement following the death of Jacky Jie Cai Liang',
    },
    url: 'https://www.brooklynda.org/2026/12/04/statement-by-brooklyn-da-eric-gonzalez-following-todays-death-of-jacky-jie-cai-liang/',
    published: { zh: '2026-12-04', en: 'Dec 4, 2026' },
  },
  apMarch: {
    name: { zh: '美联社', en: 'Associated Press' },
    title: {
      zh: '纽约民众游行悼念遇害厨师',
      en: 'New Yorkers march to honor Chinese chef killed on subway',
    },
    url: 'https://apnews.com/article/liang-new-york-subway-death-rally-16a45ae71f458404233451efbe35f29b',
    published: { zh: '2026-12-06', en: 'Dec 6, 2026' },
  },
  usaToday: {
    name: { zh: 'USA Today', en: 'USA Today' },
    title: {
      zh: '社区游行呼吁追责，家属声明反对仇恨',
      en: 'Community marches for accountability; family calls for compassion',
    },
    url: 'https://www.usatoday.com/story/news/nation/2026/12/05/brooklyn-community-marches-to-honor-chef-killed-in-subway-attack/93107498007/',
    published: { zh: '2026-12-06（更新）', en: 'Updated Dec 6, 2026' },
  },
  apIndictment: {
    name: { zh: '美联社', en: 'Associated Press' },
    title: {
      zh: '17岁涉案者被以谋杀罪起诉',
      en: '17-year-old indicted on murder charges',
    },
    url: 'https://apnews.com/video/17-year-old-indicted-on-murder-charges-in-chefs-nyc-subway-beating-death-02d7f0954406461191fda1c2085db49a',
    published: { zh: '2026-12-07', en: 'Dec 7, 2026' },
  },
  caixinCharges: {
    name: { zh: '财新', en: 'Caixin' },
    title: {
      zh: '梁杰财遭袭身亡案两嫌疑人被控谋杀',
      en: 'Two suspects charged with murder in Liang case',
    },
    url: 'https://international.caixin.com/2026-12-09/102513655.html',
    published: { zh: '2026-12-09', en: 'Dec 9, 2026' },
  },
  caixinContext: {
    name: { zh: '财新', en: 'Caixin' },
    title: {
      zh: '纽约华人厨师遭未成年人围殴致死，抗议者呼吁保障移民安全',
      en: 'Photo report on the case and calls for immigrant safety',
    },
    url: 'https://photos.caixin.com/2026-12-07/102512802.html',
    published: { zh: '2026-12-07', en: 'Dec 7, 2026' },
  },
  apPatrols: {
    name: { zh: '美联社', en: 'Associated Press' },
    title: {
      zh: '纽约加强地铁警力与国民警卫队巡逻',
      en: 'NYPD and National Guard step up patrols',
    },
    url: 'https://apnews.com/article/china-new-york-subway-attack-chef-liang-anger-54fae0ce90b296b29226c28eea42cf95',
    published: { zh: '2026-12-08', en: 'Dec 8, 2026' },
  },
  apLaw: {
    name: { zh: '美联社', en: 'Associated Press' },
    title: {
      zh: '纽约法律对未成年涉案者诉讼程序的规定',
      en: 'New York law limits prosecution of child accused in the case',
    },
    url: 'https://apnews.com/article/brooklyn-subway-attack-liang-jie-cai-442f87c91a02c71b4002cbe69003576d',
    published: { zh: '2026-12-09', en: 'Dec 9, 2026' },
  },
  nyCourts: {
    name: { zh: '纽约州法院', en: 'New York State Courts' },
    title: { zh: '“提高刑事责任年龄”制度说明', en: 'Raise the Age (RTA)' },
    url: 'https://www.nycourts.gov/help/criminal/raise-age-rta',
    published: { zh: '持续更新页', en: 'Continuously updated page' },
  },
  nyChildren: {
    name: { zh: '纽约州法院', en: 'New York State Courts' },
    title: { zh: '7至18岁未成年人涉案程序', en: 'Crimes committed by children between 7–18' },
    url: 'https://www.nycourts.gov/help/criminal/crimes-committed-children-between-7-18',
    published: { zh: '2025-08-19（页面日期）', en: 'Page dated Aug 19, 2025' },
  },
  gofundme: {
    name: { zh: 'GoFundMe 原始募捐页', en: 'Original GoFundMe page' },
    title: { zh: '帮助梁杰财家属', en: 'Help Liang Jiecai’s family after the Brooklyn subway attack' },
    url: 'https://www.gofundme.com/f/help-liang-jiecais-family-after-the-brutal-brooklyn-subway',
    published: { zh: '2026-12-01创建 · 动态更新', en: 'Created Dec 1, 2026 · Updates dynamically' },
  },
  peopleFundraiser: {
    name: { zh: 'People', en: 'PEOPLE' },
    title: { zh: 'GoFundMe确认募捐超过1000万美元', en: 'GoFundMe’s biggest fundraiser of 2026 raises over $10 million' },
    url: 'https://people.com/chef-beaten-death-nyc-subway-sparks-gofundme-biggest-fundraiser-year-12361436',
    published: { zh: '2026-12-09', en: 'Dec 9, 2026' },
  },
  cbsDeath: {
    name: { zh: 'CBS New York', en: 'CBS New York' },
    title: { zh: '家属宣布梁杰财去世并决定捐献器官', en: 'Family announces Liang’s death and organ-donation decision' },
    url: 'https://www.cbsnews.com/newyork/news/liang-jie-cai-brooklyn-subway-beating-victim-dies/',
    published: { zh: '2026-12-04 · 12-05更新', en: 'Dec 4, 2026 · Updated Dec 5' },
  },
  cbsVisas: {
    name: { zh: 'CBS News', en: 'CBS News' },
    title: { zh: '家属就赴美签证发表声明，表亲回忆梁杰财', en: 'Family statement on visas and interview with Liang’s cousin' },
    url: 'https://www.cbsnews.com/news/jie-cai-liang-family-nyc-subway-attack-visas/',
    published: { zh: '2026-12-07', en: 'Dec 7, 2026' },
  },
  abcAttorney: {
    name: { zh: 'ABC News 视频', en: 'ABC News Video' },
    title: { zh: '家属代理律师呼吁正义', en: 'Attorney representing Liang’s family calls for justice' },
    url: 'https://abcnews.com/US/video/attorney-representing-family-jacky-jie-cai-liang-calls-138766394',
    published: { zh: '2026-12-08', en: 'Dec 8, 2026' },
  },
  abcMother: {
    name: { zh: 'ABC News', en: 'ABC News' },
    title: { zh: '家属律师谈梁母与家庭近况', en: 'Family attorney discusses Liang’s mother and relatives' },
    url: 'https://abcnews.com/US/mother-new-york-city-subway-beating-victim-jacky/story?id=138784207',
    published: { zh: '2026-12-10', en: 'Dec 10, 2026' },
  },
  peopleInitial: {
    name: { zh: 'People', en: 'PEOPLE' },
    title: { zh: '案发后伤情、逮捕与家属募捐初期情况', en: 'Early report on injuries, arrests, and the family fundraiser' },
    url: 'https://people.com/chef-suffered-brain-injury-thanksgiving-eve-attack-suspects-as-young-as-12-arrested-12292874',
    published: { zh: '2026-12-01', en: 'Dec 1, 2026' },
  },
  apCommunity: {
    name: { zh: '美联社', en: 'Associated Press' },
    title: { zh: '梁杰财之死引发亚裔社区震动', en: 'After Liang Jie Cai’s killing, Asian communities are rattled' },
    url: 'https://apnews.com/article/jacky-liang-new-york-subway-asian-american-c902a8190b87fc07cb9d7acd4c040b0c',
    published: { zh: '2026-12-09', en: 'Dec 9, 2026' },
  },
  abc7Hub: {
    name: { zh: 'ABC7 New York 专题', en: 'ABC7 New York topic hub' },
    title: { zh: '梁杰财案持续报道与视频索引', en: 'Continuing coverage and video index for the Jacky Liang case' },
    url: 'https://abc7ny.com/jackyliang/',
    published: { zh: '持续更新页', en: 'Continuously updated page' },
  },
  abc7Death: {
    name: { zh: 'ABC7 New York 视频', en: 'ABC7 New York Video' },
    title: { zh: '梁杰财去世及检方回应', en: 'Liang dies after subway attack; DA responds' },
    url: 'https://abc7ny.com/story/brooklyn-chef-jacky-jie-cai-liang-dies-vicious-subway-attack-da-says/20118635/',
    published: { zh: '2026-12-04', en: 'Dec 4, 2026' },
  },
  abc7Cousin: {
    name: { zh: 'ABC7 New York', en: 'ABC7 New York' },
    title: { zh: '表亲Jimmy Wu谈梁杰财与救治情况', en: 'Cousin Jimmy Wu discusses Liang and his condition' },
    url: 'https://abc7ny.com/post/teen-arrested-brooklyn-subway-attack-liang-jie-chai/20106773/',
    published: { zh: '2026-12-02', en: 'Dec 2, 2026' },
  },
  abc7Images: {
    name: { zh: 'ABC7 New York', en: 'ABC7 New York' },
    title: { zh: '现场影像与表亲采访', en: 'Footage review and interview with Liang’s cousin' },
    url: 'https://abc7ny.com/post/brooklyn-subway-attack-video-shows-lead-beating-jacky-jie-cai-liang/20116071/',
    published: { zh: '2026-12-04', en: 'Dec 4, 2026' },
  },
  abcNewsRally: {
    name: { zh: 'ABC News 视频', en: 'ABC News Video' },
    title: { zh: '纽约民众集会悼念梁杰财', en: 'New Yorkers rally for Liang after the subway attack' },
    url: 'https://abcnews.com/US/video/new-yorkers-rally-man-attacked-subway-138706614',
    published: { zh: '2026-12-06', en: 'Dec 6, 2026' },
  },
  caixinVideo: {
    name: { zh: '财新（含视频）', en: 'Caixin (with video)' },
    title: { zh: '纽约地铁遇袭华人厨师去世引发抗议', en: 'Death of Chinese chef sparks protests in New York' },
    url: 'https://international.caixin.com/2026-12-07/102512866.html',
    published: { zh: '2026-12-07', en: 'Dec 7, 2026' },
  },
  caixinLatest: {
    name: { zh: '财新图片报道', en: 'Caixin photo report' },
    title: { zh: '纽约华人厨师遇害后，更多亚裔受害者遭遇受关注', en: 'After Liang’s killing, other Asian victims receive attention' },
    url: 'https://photos.caixin.com/2026-12-10/102514011.html',
    published: { zh: '2026-12-10', en: 'Dec 10, 2026' },
  },
  thePaper: {
    name: { zh: '澎湃新闻视频', en: 'The Paper Video' },
    title: { zh: '家属代理律师谈家属情况与捐款进展', en: 'Family attorney discusses relatives and fundraising' },
    url: 'https://www.thepaper.cn/newsDetail_forward_34651782',
    published: { zh: '2026-12-08', en: 'Dec 8, 2026' },
  },
  peopleCnInterview: {
    name: { zh: '人民网（中国甘肃网转载）', en: 'People’s Daily Online (republished by GSCN)' },
    title: { zh: '表亲采访：我们只希望能够平安回家', en: 'Interview with Liang’s cousin: We only hope to get home safely' },
    url: 'https://news.gscn.com.cn/system/2026/12/07/013592633.shtml',
    published: { zh: '2026-12-07', en: 'Dec 7, 2026' },
  },
  coverNews: {
    name: { zh: '封面新闻（网易转载）', en: 'Cover News (republished by NetEase)' },
    title: { zh: '采访纽约华人与游行参与者，记录募捐进展', en: 'Interviews with New York Chinese residents and march participants' },
    url: 'https://m.163.com/news/article/LDFU8O9E0514D3UH.html',
    published: { zh: '2026-12-06', en: 'Dec 6, 2026' },
  },
  chinaNewsConsulate: {
    name: { zh: '中国新闻网', en: 'China News Service' },
    title: { zh: '中国驻纽约总领馆：望美方公正处理梁杰财遇袭身亡案', en: 'Chinese Consulate calls for lawful handling of Liang’s case' },
    url: 'https://www.chinanews.com.cn/gj/2026/12-07/10744236.shtml',
    published: { zh: '2026-12-07', en: 'Dec 7, 2026' },
  },
  nyDailyNews: {
    name: { zh: 'New York Daily News', en: 'New York Daily News' },
    title: { zh: '法医认定死因为头部钝力伤并发症', en: 'Medical examiner determines cause and manner of death' },
    url: 'https://www.nydailynews.com/2026/12/05/death-chef-jacky-liang-homicide-blunt-force-trauma-medical-examiner/',
    published: { zh: '2026-12-05', en: 'Dec 5, 2026' },
  },
  chinaDaily: {
    name: { zh: '中国日报', en: 'China Daily' },
    title: { zh: '纽约地铁致命袭击引发追责与未成年人司法讨论', en: 'Fatal subway attack sparks calls for justice and juvenile-law debate' },
    url: 'https://www.chinadaily.com.cn/a/202612/07/WS6b1615fee4b03ebf851a0aca.html',
    published: { zh: '2026-12-07', en: 'Dec 7, 2026' },
  },
  abc7CourtUpdate: {
    name: { zh: 'ABC7 New York', en: 'ABC7 New York' },
    title: { zh: 'ABC7报道15岁涉案者指控调整', en: 'ABC7 reports revised charge for the 15-year-old' },
    url: 'https://abc7ny.com/post/jacky-liang-killing-2-teens-due-court-mamdani-meets-aapi-leaders/20140944/',
    published: { zh: '2026-12-10', en: 'Dec 10, 2026' },
  },
  abc7MayorResponse: {
    name: { zh: 'ABC7 New York', en: 'ABC7 New York' },
    title: { zh: '市长回应亚裔社区对案件处理的关切', en: 'Mayor acknowledges community concerns over the response to attacks' },
    url: 'https://abc7ny.com/post/jacky-liang-killing-mayor-mamdani-meets-asian-community-groups/20139134/',
    published: { zh: '2026-12-10', en: 'Dec 10, 2026' },
  },
} satisfies Record<string, Source>

export const timeline: FactItem[] = [
  {
    id: 'attack',
    date: '2026-11-25',
    type: 'incident',
    category: 'media',
    title: { zh: '下班乘地铁回家途中遇袭', en: 'Attacked while taking the subway home from work' },
    summary: {
      zh: '据美联社援引警方及公开信息报道，42岁的梁杰财在布鲁克林搭乘地铁回家途中遇袭，因严重头部创伤被送医。为避免传播伤害性画面，本页不转载现场视频。',
      en: 'According to the Associated Press, citing police and public information, 42-year-old Liang Jie Cai was attacked while heading home from work in Brooklyn and hospitalized with severe head trauma. Graphic footage is not reproduced here.',
    },
    source: sources.apAttack,
    verified: VERIFIED_DATE,
  },
  {
    id: 'death-statement',
    date: '2026-12-04',
    type: 'judicial',
    category: 'official',
    title: { zh: '梁杰财去世；检方公布当时程序安排', en: 'Liang dies; prosecutors announce the procedural position' },
    summary: {
      zh: '检方声明确认梁杰财去世，并称大陪审团当日以二级谋杀未遂等指控起诉17岁涉案者；检方表示将在法医报告完成后再次提交大陪审团，寻求二级谋杀指控。',
      en: 'Prosecutors confirmed Liang’s death and said a grand jury had indicted the 17-year-old on charges including second-degree attempted murder. The office said it would return to the grand jury to seek second-degree murder charges after the medical examiner’s report.',
    },
    source: sources.daStatement,
    verified: VERIFIED_DATE,
  },
  {
    id: 'family-organ-donation',
    date: '2026-12-04',
    type: 'community',
    category: 'statement',
    title: { zh: '家属宣布捐献梁杰财器官', en: 'Family announces organ donation' },
    summary: {
      zh: 'CBS刊发家属声明：家属确认梁杰财去世，决定捐献其器官，并感谢社区祈祷、支持与捐款。此处仅记录家属公开发言，不扩展医疗细节。',
      en: 'In a statement published by CBS, the family confirmed Liang’s death, announced their decision to donate his organs, and thanked the community for its prayers, support, and donations. No additional medical details are inferred here.',
    },
    source: sources.cbsDeath,
    verified: VERIFIED_DATE,
  },
  {
    id: 'march',
    date: '2026-12-05',
    type: 'community',
    category: 'statement',
    title: { zh: '社区悼念游行；家属呼吁以同情回应', en: 'Community march; family calls for compassion' },
    summary: {
      zh: '民众聚集并走过布鲁克林大桥，要求追责和改善公共安全。USA Today报道，家属通过亲属发表声明，呼吁支持者以同情而非仇恨回应这场悲剧。',
      en: 'Community members marched across the Brooklyn Bridge seeking accountability and public safety. USA Today reported that a statement delivered on the family’s behalf asked supporters to respond with compassion rather than hatred.',
    },
    source: sources.usaToday,
    verified: VERIFIED_DATE,
  },
  {
    id: 'indictment',
    date: '2026-12-07',
    type: 'judicial',
    category: 'media',
    title: { zh: '17岁涉案者被以谋杀罪起诉', en: 'Murder indictment reported for the 17-year-old' },
    summary: {
      zh: '美联社报道，17岁涉案者被大陪审团以谋杀罪起诉，将作为成年人面对诉讼；另一名年幼涉案者同日在家庭法院出庭。起诉是指控，不是定罪。',
      en: 'The Associated Press reported that the 17-year-old was indicted on a murder charge and would face trial as an adult, while a younger accused youth appeared in family court. An indictment is an accusation, not a conviction.',
    },
    source: sources.apIndictment,
    verified: VERIFIED_DATE,
  },
  {
    id: 'family-visas',
    date: '2026-12-07',
    type: 'community',
    category: 'statement',
    title: { zh: '家属就赴美签证与团聚悼念发表声明', en: 'Family issues statement on visas and grieving together' },
    summary: {
      zh: 'CBS刊发家属声明：家属感谢促成赴美签证的人员，并表示能够亲自团聚悼念梁杰财意义重大。报道同时刊出对表亲Jiming Wu的采访。',
      en: 'In a statement published by CBS, the family thanked those who helped secure travel visas and said that being together to grieve and honor Liang meant more than words could say. The report also includes an interview with his cousin, Jiming Wu.',
    },
    source: sources.cbsVisas,
    verified: VERIFIED_DATE,
  },
  {
    id: 'patrols',
    date: '2026-12-08',
    type: 'community',
    category: 'media',
    title: { zh: '纽约宣布加强地铁巡逻', en: 'New York expands subway patrols' },
    summary: {
      zh: '美联社报道，纽约市每天增派100名警察巡逻地铁，州政府同时扩大国民警卫队在车站的部署。该措施属于公共安全回应，不是案件事实认定。',
      en: 'The Associated Press reported that the city added 100 police officers per day to subway patrols while the state expanded National Guard deployment across stations. This is a public-safety response, not a finding about guilt.',
    },
    source: sources.apPatrols,
    verified: VERIFIED_DATE,
  },
  {
    id: 'charges-update',
    date: '2026-12-09',
    type: 'judicial',
    category: 'media',
    title: { zh: '媒体报道三名涉案者的最新指控差异', en: 'Reports distinguish the charges facing the three youths' },
    summary: {
      zh: '财新报道，两名男性涉案者的指控升级为谋杀相关罪名；15岁涉案者面对的指控较轻。本条只记录该报道所列信息，不把不同涉案者的指控相互套用。',
      en: 'Caixin reported upgraded murder-related charges for the two male youths and less serious charges for the 15-year-old. This entry records only the attributed report and does not transfer one person’s charges to another.',
    },
    source: sources.caixinCharges,
    verified: VERIFIED_DATE,
  },
  {
    id: 'fundraiser-dec9',
    date: '2026-12-09',
    type: 'community',
    category: 'media',
    title: { zh: 'GoFundMe确认家属募捐超过1000万美元', en: 'GoFundMe confirms more than $10 million raised for the family' },
    summary: {
      zh: 'People引述GoFundMe发言人报道，截至12月9日，家属募捐已超过1000万美元，成为该平台2026年规模最大的募捐项目。此金额对应报道时点；实时数额以原始募捐页为准，本站不直接收款。',
      en: 'PEOPLE cited a GoFundMe spokesperson saying that, as of December 9, the family fundraiser had exceeded $10 million and was the platform’s largest fundraiser of 2026. The amount is tied to that reporting date; current figures remain on the original page. This site does not collect payments.',
    },
    source: sources.peopleFundraiser,
    verified: VERIFIED_DATE,
  },
  {
    id: 'charges-dec10',
    date: '2026-12-10',
    type: 'judicial',
    category: 'media',
    title: { zh: 'ABC7报道15岁涉案者指控调整', en: 'ABC7 reports a revised charge for the 15-year-old' },
    summary: {
      zh: 'ABC7在12月10日报道中写明，15岁涉案者的指控已调整为袭击未遂。本站仅记录该媒体当日报道，不预测法院后续决定或案件结果。',
      en: 'ABC7 reported on December 10 that the 15-year-old’s charge had been reduced to attempted assault. This entry records that attributed report only and does not predict later judicial decisions or outcomes.',
    },
    source: sources.abc7CourtUpdate,
    verified: VERIFIED_DATE,
  },
]

export const updates: FactItem[] = [timeline[9], timeline[8], timeline[5]]

export const tracks = [
  {
    id: 'age12',
    age: { zh: '案发时12岁', en: 'Age 12 at the incident' },
    now: { zh: '现已满13岁', en: 'Has since turned 13' },
    venue: { zh: '家庭法院', en: 'Family Court' },
    status: { zh: '据媒体报道', en: 'Reported procedural track' },
    body: {
      zh: '本案报道显示，该涉案者在家庭法院面对谋杀及过失杀人相关指控。年龄应按案发时理解，不能因之后生日而直接改写本案管辖。',
      en: 'Reports place this accused youth in Family Court on murder- and manslaughter-related charges. Age is assessed at the time of the incident; a later birthday does not by itself rewrite venue.',
    },
    note: {
      zh: '家庭法院程序通常不公开，本站不展示其姓名、照片或其他身份信息。',
      en: 'Family Court proceedings are generally confidential. This site does not display the youth’s name, photograph, or identifying details.',
    },
    source: sources.caixinCharges,
    category: 'media' as SourceCategory,
  },
  {
    id: 'age15',
    age: { zh: '案发时15岁', en: 'Age 15 at the incident' },
    now: { zh: '指控与另外两人不同', en: 'Charges differ from the other two' },
    venue: { zh: '家庭法院', en: 'Family Court' },
    status: { zh: '据媒体报道', en: 'Reported procedural track' },
    body: {
      zh: '本案报道显示，该涉案者在家庭法院处理，当前报道所列指控较轻。不能把另外两人的罪名或参与程度直接套用到此人。',
      en: 'Reports place this accused youth in Family Court and list less serious charges. Charges or alleged conduct attributed to the other two should not be imputed to this person.',
    },
    note: {
      zh: '一般而言，13至15岁者是否进入少年庭或家庭法院，还取决于具体罪名及法院决定。',
      en: 'More generally, for ages 13–15, Youth Part versus Family Court can depend on the exact charge and judicial decisions.',
    },
    source: sources.caixinCharges,
    category: 'media' as SourceCategory,
  },
  {
    id: 'age17',
    age: { zh: '案发时17岁', en: 'Age 17 at the incident' },
    now: { zh: '以谋杀罪起诉', en: 'Indicted on a murder charge' },
    venue: { zh: '最高法院少年庭', en: 'Supreme Court, Youth Part' },
    status: { zh: '据媒体报道', en: 'Reported procedural track' },
    body: {
      zh: '本案报道显示，该涉案者被大陪审团以二级谋杀罪起诉，并将作为成年人面对诉讼。此处只记录报道所列程序，不加入后续日期或结果预测。',
      en: 'Reports say this accused youth was indicted on second-degree murder and will face trial as an adult. This entry records only the reported procedure, without later dates or outcome predictions.',
    },
    note: {
      zh: '纽约州一般规则：16或17岁者被控重罪时，案件先在最高法院或县法院少年庭审理，也可能依法移送家庭法院。',
      en: 'Under New York’s general rule, felony cases involving 16- or 17-year-olds begin in the Youth Part of Supreme or County Court and may be transferred to Family Court.',
    },
    source: sources.apIndictment,
    category: 'media' as SourceCategory,
  },
]

export const faqs: FactItem[] = [
  {
    id: 'conviction',
    date: '2026-12-10',
    type: 'judicial',
    category: 'official',
    title: { zh: '被起诉是否等于已经有罪？', en: 'Does an indictment mean guilt has been established?' },
    summary: {
      zh: '不等于。起诉书或大陪审团起诉是指控文书，不是有罪证明。只有在认罪或经法定程序裁判后，才应使用“被定罪”等表述。',
      en: 'No. An indictment is an accusatory instrument, not proof of guilt. “Convicted” should only be used after a guilty plea or a determination through the legal process.',
    },
    source: sources.daStatement,
    verified: VERIFIED_DATE,
  },
  {
    id: 'same-charges',
    date: '2026-12-10',
    type: 'judicial',
    category: 'media',
    title: { zh: '三人是否面对相同罪名、走同一程序？', en: 'Do all three face the same charges and procedure?' },
    summary: {
      zh: '不是。公开报道列出了不同的指控和审理路径。网站以“案发年龄”区分三人，是为了避免身份曝光，也避免把一人的指控误写到另一人身上。',
      en: 'No. Public reports describe different charges and procedural tracks. This site distinguishes the youths by age at the incident to protect identities and prevent cross-attribution.',
    },
    source: sources.caixinCharges,
    verified: VERIFIED_DATE,
  },
  {
    id: 'age-discrepancy',
    date: '2026-12-10',
    type: 'judicial',
    category: 'media',
    title: { zh: '为什么有的报道写12岁，有的写13岁？', en: 'Why do reports refer to both age 12 and age 13?' },
    summary: {
      zh: '两者对应不同时间点：该涉案者案发时12岁，之后年满13岁。本站统一写作“案发时12岁（现13岁）”，司法流程比较以案发年龄为准。',
      en: 'They refer to different points in time: the youth was 12 at the incident and has since turned 13. This site uses “12 at the incident (now 13)” and compares procedure by age at the incident.',
    },
    source: sources.apPatrols,
    verified: VERIFIED_DATE,
  },
]


function archiveEntry(
  id: string,
  format: ArchiveFormat,
  source: Source,
  category: SourceCategory,
  summary: Localized,
  note?: Localized,
): ArchiveItem {
  return {
    id,
    format,
    title: source.title,
    summary,
    source,
    category,
    verified: VERIFIED_DATE,
    ...(note ? { note } : {}),
  }
}

export const sourceArchive: ArchiveItem[] = [
  archiveEntry('people-fundraiser', 'donation', sources.peopleFundraiser, 'media', {
    zh: 'GoFundMe发言人向People确认，截至12月9日募捐超过1000万美元；报道同时说明小额捐赠的构成。',
    en: 'A GoFundMe spokesperson told PEOPLE that donations exceeded $10 million as of December 9; the report also describes the share of smaller gifts.',
  }),
  archiveEntry('gofundme-original', 'donation', sources.gofundme, 'statement', {
    zh: '由表亲Jiming Wu发起的原始募捐页，包含发起人说明与后续更新。本站仅提供外链，不经手捐款。',
    en: 'The original fundraiser created by cousin Jiming Wu, with the organizer’s description and updates. This site links out only and handles no donations.',
  }, {
    zh: '动态页面：金额和捐赠人数可能随时变化，请以原页显示为准。',
    en: 'Dynamic page: totals and donor counts may change; refer to the live original page.',
  }),
  archiveEntry('the-paper-fundraiser', 'donation', sources.thePaper, 'media', {
    zh: '澎湃新闻12月8日视频报道，呈现家属代理律师发言及当时捐款进展。金额只对应报道时点。',
    en: 'The Paper’s December 8 video records the family attorney’s comments and the fundraising total at that reporting time.',
  }),
  archiveEntry('cbs-family-death', 'family', sources.cbsDeath, 'statement', {
    zh: '家属宣布梁杰财去世、决定捐献器官，并感谢社区支持；同页也收录此后在集会上宣读的家属发言。',
    en: 'The family announces Liang’s death and organ-donation decision and thanks supporters; the page also carries a later statement read at the rally.',
  }),
  archiveEntry('cbs-family-visas', 'family', sources.cbsVisas, 'statement', {
    zh: '家属就赴美签证与团聚悼念发表完整声明，报道另附表亲采访。',
    en: 'The family’s statement on travel visas and grieving together, alongside an interview with Liang’s cousin.',
  }),
  archiveEntry('usa-today-family', 'family', sources.usaToday, 'statement', {
    zh: '报道12月5日集会，并记录家属通过亲属呼吁以同情而非仇恨回应悲剧。',
    en: 'Coverage of the December 5 march and the family’s call, delivered through a relative, for compassion rather than hatred.',
  }),
  archiveEntry('abc-attorney-video', 'interview', sources.abcAttorney, 'statement', {
    zh: 'ABC News视频采访家属代理律师Jennifer Wu，主题为家属对正义与追责的诉求。',
    en: 'ABC News interviews family attorney Jennifer Wu about the family’s call for justice and accountability.',
  }),
  archiveEntry('abc-family-attorney', 'interview', sources.abcMother, 'media', {
    zh: 'ABC News采访家属代理律师，说明家属近况。涉及家庭成员的内容仅限律师公开陈述。',
    en: 'ABC News interviews the family attorney about relatives’ current situation. Only information publicly stated by the attorney is included.',
  }),
  archiveEntry('abc7-cousin', 'interview', sources.abc7Cousin, 'media', {
    zh: '表亲Jimmy Wu回忆梁杰财自学英语及住院期间的家庭处境。',
    en: 'Cousin Jimmy Wu discusses Liang’s English studies and the family’s experience during his hospitalization.',
  }),
  archiveEntry('people-cn-cousin', 'interview', sources.peopleCnInterview, 'media', {
    zh: '人民网采访表亲Jimmy Wu；他表示希望类似悲剧不再发生，当时暂不评论司法惩处问题。',
    en: 'People’s Daily Online interviews Jimmy Wu, who says he hopes similar tragedies will not recur and declines at that time to comment on legal punishment.',
  }),
  archiveEntry('cover-news-interviews', 'interview', sources.coverNews, 'media', {
    zh: '封面新闻采访多位游行参与者，记录公共安全诉求及12月6日发稿时的募捐情况。',
    en: 'Cover News interviews march participants about public safety and records fundraising as of its December 6 publication.',
  }),
  archiveEntry('abc7-death-video', 'video', sources.abc7Death, 'media', {
    zh: 'ABC7视频报道梁杰财去世及检方回应，另含对表亲和检察官的采访。',
    en: 'ABC7 video coverage of Liang’s death and the prosecution response, including interviews with his cousin and the district attorney.',
  }),
  archiveEntry('abc7-footage', 'video', sources.abc7Images, 'media', {
    zh: 'ABC7结合所获影像与表亲采访还原其报道中的案发经过；本站不转载相关画面。',
    en: 'ABC7 discusses obtained footage and interviews Liang’s cousin. The footage is not reproduced on this site.',
  }, {
    zh: '内容提示：原始页面可能包含袭击画面或相关描述，打开前请自行判断。',
    en: 'Content warning: the original page may contain attack footage or descriptions. Use discretion before opening.',
  }),
  archiveEntry('abc-rally-video', 'video', sources.abcNewsRally, 'media', {
    zh: 'ABC News视频记录纽约民众集会与跨桥游行。',
    en: 'ABC News video records the New York rally and march across the Brooklyn Bridge.',
  }),
  archiveEntry('ap-indictment-video', 'video', sources.apIndictment, 'media', {
    zh: '美联社视频报道17岁涉案者被以谋杀罪起诉。起诉不等于定罪。',
    en: 'Associated Press video reports the murder indictment of the 17-year-old. An indictment is not a conviction.',
  }),
  archiveEntry('caixin-video', 'video', sources.caixinVideo, 'media', {
    zh: '财新图文与视频报道，涵盖案件、12月5日抗议和公共回应。',
    en: 'Caixin’s written and video report covers the case, the December 5 protest, and public responses.',
  }),
  archiveEntry('ap-attack', 'report', sources.apAttack, 'media', {
    zh: '美联社综合警方、检方及公开资料，报道遇袭、死亡与当时指控。',
    en: 'The Associated Press reports the attack, death, and then-current charges using police, prosecutors, and public information.',
  }),
  archiveEntry('ap-march', 'report', sources.apMarch, 'media', {
    zh: '美联社报道12月5日悼念游行、家属出席与公共安全诉求。',
    en: 'The Associated Press covers the December 5 memorial march, relatives’ attendance, and public-safety demands.',
  }),
  archiveEntry('ap-community', 'report', sources.apCommunity, 'media', {
    zh: '美联社12月9日报道亚裔社区反应、公共安全回应及反对族群对立的呼声。',
    en: 'The Associated Press reports on Asian community reactions, public-safety measures, and calls against intergroup division on December 9.',
  }),
  archiveEntry('ap-patrols', 'report', sources.apPatrols, 'media', {
    zh: '美联社报道纽约市与州政府加强地铁巡逻，并说明措施适用范围。',
    en: 'The Associated Press reports expanded city and state subway patrols and explains their scope.',
  }),
  archiveEntry('ap-law', 'report', sources.apLaw, 'media', {
    zh: '美联社解释本案涉及的纽约未成年人司法程序与年龄规则。',
    en: 'The Associated Press explains New York juvenile-justice procedures and age rules relevant to the case.',
  }),
  archiveEntry('caixin-charges', 'report', sources.caixinCharges, 'media', {
    zh: '财新12月9日报道三名涉案者的指控差异、法医信息及后续公共事件。',
    en: 'Caixin’s December 9 report distinguishes the youths’ charges and covers medical-examiner information and subsequent public events.',
  }),
  archiveEntry('caixin-latest', 'report', sources.caixinLatest, 'media', {
    zh: '财新12月10日图片报道，关注梁杰财案及其他亚裔受害者事件。',
    en: 'Caixin’s December 10 photo report addresses Liang’s case and other incidents involving Asian victims.',
  }),
  archiveEntry('caixin-photos', 'report', sources.caixinContext, 'media', {
    zh: '财新12月7日图集记录集会、游行与家属相关公开信息。',
    en: 'Caixin’s December 7 photo report documents the rally, march, and public information concerning the family.',
  }),
  archiveEntry('people-initial', 'report', sources.peopleInitial, 'media', {
    zh: 'People早期报道，记录案发后伤情、逮捕及募捐启动时的家属说明。',
    en: 'PEOPLE’s early report records the injuries, arrests, and family explanation when the fundraiser began.',
  }),
  archiveEntry('china-news-consulate', 'report', sources.chinaNewsConsulate, 'media', {
    zh: '中国新闻网刊发中国驻纽约总领馆12月6日回应，包括哀悼、慰问与依法提供协助。',
    en: 'China News Service publishes the Chinese Consulate’s December 6 response, including condolences and an offer of lawful assistance.',
  }),
  archiveEntry('nydn-medical-examiner', 'report', sources.nyDailyNews, 'media', {
    zh: 'New York Daily News报道纽约法医对死亡方式与死因的认定。',
    en: 'The New York Daily News reports the New York medical examiner’s manner- and cause-of-death findings.',
  }),
  archiveEntry('china-daily-context', 'report', sources.chinaDaily, 'media', {
    zh: '中国日报英文报道，涵盖12月5日游行、募捐及未成年人司法讨论。',
    en: 'China Daily’s English-language report covers the December 5 march, fundraising, and juvenile-justice debate.',
  }),
  archiveEntry('abc7-court-update', 'report', sources.abc7CourtUpdate, 'media', {
    zh: 'ABC7在12月10日报道15岁涉案者的指控调整，并汇总其他两名涉案者当时程序状态。',
    en: 'ABC7’s December 10 report covers the revised charge for the 15-year-old and the then-current procedural status of the other two youths.',
  }),
  archiveEntry('abc7-mayor-response', 'report', sources.abc7MayorResponse, 'media', {
    zh: 'ABC7报道纽约市长与亚裔社区领袖会面及其对回应迟延的说明；不收录报道中的结果预测。',
    en: 'ABC7 covers the mayor’s meeting with Asian community leaders and his explanation for the delayed response. Outcome predictions in the report are not carried over.',
  }),
  archiveEntry('abc7-topic-hub', 'report', sources.abc7Hub, 'media', {
    zh: 'ABC7持续更新的案件专题索引，汇集其文字报道与视频，便于回查该媒体完整报道序列。',
    en: 'ABC7’s continuously updated case hub collects its written and video coverage for checking that outlet’s full reporting sequence.',
  }),
  archiveEntry('da-statement', 'official', sources.daStatement, 'official', {
    zh: '布鲁克林地区检察官办公室12月4日原始声明，确认死亡及当时程序安排。',
    en: 'The Brooklyn District Attorney’s original December 4 statement confirming the death and the procedural position at that time.',
  }),
  archiveEntry('ny-courts-rta', 'official', sources.nyCourts, 'official', {
    zh: '纽约州法院关于Raise the Age制度的官方说明，属于一般规则而非本案裁判。',
    en: 'The New York Courts’ official Raise the Age guide. This is a general rule, not a ruling in this case.',
  }),
  archiveEntry('ny-courts-children', 'official', sources.nyChildren, 'official', {
    zh: '纽约州法院关于7至18岁未成年人涉案程序的官方说明。',
    en: 'The New York Courts’ official guide to proceedings involving children ages 7–18.',
  }),
]


export const videoArchive: VideoItem[] = [
  {
    id: 'family-attorney-interview',
    eyebrow: { zh: '影像 01 / 家属律师采访', en: 'VIDEO 01 / FAMILY ATTORNEY INTERVIEW' },
    title: {
      zh: 'Jennifer Wu：家属所要求的正义与追责',
      en: 'Jennifer Wu on the family’s call for justice and accountability',
    },
    summary: {
      zh: 'ABC News于12月8日播出的家属代理律师采访，内容涉及家属诉求、公共安全与案件程序。',
      en: 'ABC News’ December 8 interview with the family’s attorney about the family’s demands, public safety, and the legal process.',
    },
    source: sources.abcAttorney,
    poster: 'https://i.abcnewsfe.com/a/4f0fef95-fd30-462c-822e-a4eddc473b6f/261208_attorney2_abcnl_12082026_vert_hpMain_16x9.jpg',
    streamUrl: 'https://service-pkgabcnews.akamaized.net/opp/hls/abcnews/2026/12/261208_attorney2_abcnl_12082026_vert_,500,800,1200,1800,2500,3200,4500,.mp4.csmil/playlist.m3u8',
    verified: VERIFIED_DATE,
  },
  {
    id: 'memorial-rally',
    eyebrow: { zh: '影像 02 / 悼念集会', en: 'VIDEO 02 / MEMORIAL RALLY' },
    title: {
      zh: '纽约民众集会与跨桥悼念游行',
      en: 'New Yorkers gather and march in Liang’s memory',
    },
    summary: {
      zh: 'ABC News于12月6日发布的现场视频，记录集会参与者、标语与悼念发言。',
      en: 'ABC News footage published December 6 records rally participants, signs, and remarks in Liang’s memory.',
    },
    source: sources.abcNewsRally,
    poster: 'https://i.abcnewsfe.com/a/f0f4cdf8-0e16-40c5-b088-9b97dbf4d4a3/261206_NY_ATTACK_vert_hpMain_16x9.jpg',
    streamUrl: 'https://service-pkgabcnews.akamaized.net/opp/hls/abcnews/2026/12/261206_NY_ATTACK_vert_,500,800,1200,1800,2500,3200,4500,.mp4.csmil/playlist.m3u8',
    verified: VERIFIED_DATE,
  },
]
