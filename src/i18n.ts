import type { Language, Localized } from './content'
import { translationTables } from './i18n-data'

export const languageOptions: ReadonlyArray<{ code: Language; label: string }> = [
  { code: 'zh', label: '中文' },
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'العربية' },
  { code: 'bn', label: 'বাংলা' },
  { code: 'de', label: 'Deutsch' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'id', label: 'Bahasa Indonesia' },
  { code: 'it', label: 'Italiano' },
  { code: 'ja', label: '日本語' },
  { code: 'ko', label: '한국어' },
  { code: 'ms', label: 'Bahasa Melayu' },
  { code: 'nl', label: 'Nederlands' },
  { code: 'pl', label: 'Polski' },
  { code: 'pt', label: 'Português' },
  { code: 'ru', label: 'Русский' },
  { code: 'sw', label: 'Kiswahili' },
  { code: 'th', label: 'ไทย' },
  { code: 'tr', label: 'Türkçe' },
  { code: 'ur', label: 'اردو' },
  { code: 'vi', label: 'Tiếng Việt' },
]

export const rtlLanguages: ReadonlySet<Language> = new Set(['ar', 'ur'])

export function isLanguage(value: string | null): value is Language {
  return languageOptions.some((option) => option.code === value)
}

export function tx(source: string, lang: Language): string {
  if (lang === 'zh' || lang === 'en') return source
  return translationTables[lang]?.[source] ?? source
}

export function tr(value: Localized, lang: Language): string {
  if (lang === 'zh') return value.zh
  if (lang === 'en') return value.en
  return tx(value.en, lang)
}

export function translateTree<T>(value: T, lang: Language): T {
  if (typeof value === 'string') return tx(value, lang) as T
  if (Array.isArray(value)) return value.map((item) => translateTree(item, lang)) as T
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, translateTree(item, lang)]),
    ) as T
  }
  return value
}
