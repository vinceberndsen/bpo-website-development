import type { Locale } from '@/lib/i18n/config'
import type { Dictionary } from '@/lib/i18n/get-dictionary'
import { localePath, paths } from '@/lib/routes'
import { CheckList } from '@/components/ui-kit/blocks'
import { ButtonLink } from '@/components/ui-kit/button-link'
import { CtaBand } from '@/components/ui-kit/cta-band'
import { PageHero } from '@/components/ui-kit/page-hero'
import { Section, SectionHeader } from '@/components/ui-kit/section'

/** "Opportunities" page, served at /services. The former service detail pages redirect here. */
export function ServicesOverviewPage({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.services
  const p = (path: string) => localePath(locale, path)

  return (
    <>
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} intro={t.hero.intro} image="hero" imageAlt={dict.images.hero}>
        <ButtonLink href={p(paths.careers)} withArrow>
          {dict.common.discussYourTeam}
        </ButtonLink>
        <ButtonLink href={p(paths.howItWorks)} variant="outline">
          {dict.common.seeHowItWorks}
        </ButtonLink>
      </PageHero>

      <Section labelledBy="families-title">
        <div className="flex flex-col gap-10">
          <SectionHeader id="families-title" title={t.families.title} intro={t.families.intro} />
          <ul className="grid gap-px overflow-hidden rounded-lg border bg-border md:grid-cols-2 lg:grid-cols-3">
            {t.families.items.map((item) => (
              <li key={item.id} id={item.id} className="flex scroll-mt-28 flex-col gap-3 bg-card p-6 sm:p-8">
                <h3 className="text-lg font-semibold leading-snug">{item.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <h2 className="font-serif text-2xl font-medium sm:text-3xl">{t.expect.title}</h2>
            <CheckList items={t.expect.items} />
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="font-serif text-2xl font-medium sm:text-3xl">{t.requirements.title}</h2>
            <CheckList items={t.requirements.items} icon="dash" />
          </div>
        </div>
      </Section>

      <CtaBand
        title={dict.closingCta.title}
        body={dict.closingCta.body}
        primary={{ href: p(paths.careers), label: dict.common.discussYourTeam }}
        secondary={{ href: p(paths.markets), label: dict.nav.markets }}
      />
    </>
  )
}
