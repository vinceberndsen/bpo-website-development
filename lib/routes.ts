import type { Locale } from '@/lib/i18n/config'

/**
 * The former B2B service detail pages (/services/<slug>) were merged into /services
 * ("Opportunities") and are permanently redirected in next.config.mjs.
 */
export const legalSlugs = ['privacy', 'recruitment-privacy', 'cookies', 'company'] as const
export type LegalSlug = (typeof legalSlugs)[number]

export const paths = {
  home: '',
  services: '/services',
  howItWorks: '/how-it-works',
  markets: '/markets-and-languages',
  about: '/about',
  careers: '/careers',
  contact: '/contact',
  legal: (slug: LegalSlug) => `/legal/${slug}`,
} as const

/** Locale-independent path suffixes of every page, used for the sitemap and hreflang. */
export const allPagePaths: string[] = [
  paths.home,
  paths.services,
  paths.howItWorks,
  paths.markets,
  paths.about,
  paths.careers,
  paths.contact,
  ...legalSlugs.map(paths.legal),
]

export function localePath(locale: Locale, path: string = ''): string {
  return `/${locale}${path}`
}
