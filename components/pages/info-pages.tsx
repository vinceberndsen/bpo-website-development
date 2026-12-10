import type { Locale } from '@/lib/i18n/config'
import type { Dictionary } from '@/lib/i18n/get-dictionary'
import { localePath, paths } from '@/lib/routes'
import { CheckList, FeatureGrid, ProcessSteps } from '@/components/ui-kit/blocks'
import { ButtonLink, TextLink } from '@/components/ui-kit/button-link'
import { CtaBand } from '@/components/ui-kit/cta-band'
import { PageHero } from '@/components/ui-kit/page-hero'
import { Photo } from '@/components/ui-kit/photo'
import { Section, SectionHeader } from '@/components/ui-kit/section'

type PageProps = { locale: Locale; dict: Dictionary }

function ClosingCta({ locale, dict }: PageProps) {
  return (
    <CtaBand
      title={dict.closingCta.title}
      body={dict.closingCta.body}
      primary={{ href: localePath(locale, paths.careers), label: dict.common.discussYourTeam }}
      secondary={{ href: localePath(locale, paths.contact), label: dict.nav.contact }}
    />
  )
}

export function HowItWorksPage({ locale, dict }: PageProps) {
  const t = dict.howItWorks
  return (
    <>
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} intro={t.hero.intro} image="roadTrip" imageAlt={dict.images.roadTrip} />

      <Section labelledBy="steps-title">
        <div className="flex flex-col gap-12">
          <h2 id="steps-title" className="sr-only">
            {t.hero.title}
          </h2>
          <ProcessSteps steps={t.steps} stepLabel={dict.common.stepLabel} columns={3} />
          <aside className="max-w-3xl rounded-lg border bg-card p-6 sm:p-8">
            <h3 className="font-semibold">{t.timing.title}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{t.timing.body}</p>
          </aside>
        </div>
      </Section>

      <Section tone="muted" labelledBy="practical-title">
        <div className="flex flex-col gap-10">
          <SectionHeader id="practical-title" title={t.practical.title} intro={t.practical.intro} />
          <FeatureGrid items={t.practical.items} columns={3} />
          <p className="text-sm leading-relaxed text-muted-foreground">{t.practical.note}</p>
        </div>
      </Section>

      <ClosingCta locale={locale} dict={dict} />
    </>
  )
}

export function MarketsPage({ locale, dict }: PageProps) {
  const t = dict.markets
  return (
    <>
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} intro={t.hero.intro} image="athensView" imageAlt={dict.images.athensView} />

      <Section labelledBy="languages-title">
        <div className="flex flex-col gap-10">
          <SectionHeader id="languages-title" title={t.languages.title} intro={t.note} />
          <FeatureGrid items={t.languages.items} columns={3} />
        </div>
      </Section>

      <Section tone="muted">
        <div className="grid gap-6 md:grid-cols-2">
          {[t.swiss, t.other].map((block) => (
            <div key={block.title} className="rounded-lg border bg-card p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-medium">{block.title}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{block.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <ClosingCta locale={locale} dict={dict} />
    </>
  )
}

export function AboutPage({ locale, dict }: PageProps) {
  const t = dict.about
  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        intro={t.hero.intro}
        image="athensAcropolis"
        imageAlt={dict.images.athensAcropolis}
      />

      <Section labelledBy="story-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-7">
            <h2 id="story-title" className="font-serif text-3xl font-medium leading-tight sm:text-4xl">
              {t.story.title}
            </h2>
            {t.story.paragraphs.map((para) => (
              <p key={para} className="text-lg leading-relaxed text-muted-foreground">
                {para}
              </p>
            ))}
          </div>
          <Photo
            name="athensStreet"
            alt={dict.images.athensStreet}
            className="aspect-[4/5] lg:col-span-5"
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
        </div>
      </Section>

      <Section tone="muted" labelledBy="principles-title">
        <div className="flex flex-col gap-10">
          <SectionHeader id="principles-title" title={t.principles.title} />
          <FeatureGrid items={t.principles.items} columns={3} />
        </div>
      </Section>

      <Section labelledBy="about-apart-title">
        <div className="flex max-w-3xl flex-col gap-4">
          <h2 id="about-apart-title" className="font-serif text-3xl font-medium leading-tight">
            {t.apart.title}
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">{t.apart.body}</p>
        </div>
      </Section>

      <Section tone="muted" labelledBy="founder-title">
        <div className="flex max-w-3xl flex-col gap-4">
          <h2 id="founder-title" className="font-serif text-3xl font-medium leading-tight">
            {t.founder.title}
          </h2>
          <p className="leading-relaxed text-muted-foreground">{t.founder.body}</p>
        </div>
      </Section>

      <Section labelledBy="status-title">
        <div className="max-w-3xl">
          <h2 id="status-title" className="font-serif text-2xl font-medium">
            {t.status.title}
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">{t.status.body}</p>
          <p className="mt-4">
            <TextLink href={localePath(locale, paths.legal('company'))}>{t.status.link}</TextLink>
          </p>
        </div>
      </Section>

      <ClosingCta locale={locale} dict={dict} />
    </>
  )
}

export function CareersIntro({ dict }: { dict: Dictionary }) {
  const t = dict.careers
  return (
    <>
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} intro={t.hero.intro} image="athensStreet" imageAlt={dict.images.athensStreet}>
        <ButtonLink href="#interest-form" withArrow>
          {dict.common.discussYourTeam}
        </ButtonLink>
      </PageHero>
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
      <Section labelledBy="careers-apart-title">
        <div className="flex max-w-3xl flex-col gap-4">
          <h2 id="careers-apart-title" className="font-serif text-2xl font-medium sm:text-3xl">
            {t.apart.title}
          </h2>
          <p className="leading-relaxed text-muted-foreground">{t.apart.body}</p>
        </div>
      </Section>
    </>
  )
}
