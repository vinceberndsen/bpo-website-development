import type { Locale } from '@/lib/i18n/config'
import type { Dictionary } from '@/lib/i18n/get-dictionary'
import type { ImageKey } from '@/lib/images'
import { localePath, paths } from '@/lib/routes'
import { Faq, FeatureGrid, ProcessSteps } from '@/components/ui-kit/blocks'
import { ButtonLink, TextLink } from '@/components/ui-kit/button-link'
import { CtaBand } from '@/components/ui-kit/cta-band'
import { Photo } from '@/components/ui-kit/photo'
import { Eyebrow, Section, SectionHeader } from '@/components/ui-kit/section'

export function HomePage({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home
  const p = (path: string) => localePath(locale, path)

  return (
    <>
      <section className="border-b">
        <div className="container-page grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
          <div className="lg:col-span-6">
            <Eyebrow>{t.hero.eyebrow}</Eyebrow>
            <h1 className="font-serif text-4xl font-medium leading-[1.06] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {t.hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">{t.hero.intro}</p>
            <p className="mt-4 max-w-xl border-l-2 border-accent pl-4 text-sm leading-relaxed text-muted-foreground">
              {t.hero.shortLine}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={p(paths.careers)} withArrow>
                {dict.common.discussYourTeam}
              </ButtonLink>
              <ButtonLink href={p(paths.howItWorks)} variant="outline">
                {dict.common.exploreExpertise}
              </ButtonLink>
            </div>
          </div>
          <Photo
            name="hero"
            alt={dict.images.hero}
            priority
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="aspect-[4/3] lg:col-span-6 lg:aspect-[5/4]"
          />
        </div>
        <div className="border-t bg-card">
          <div className="container-page">
            <h2 className="sr-only">{t.strip.label}</h2>
            <ul className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
              {t.strip.items.map((item) => (
                <li key={item} className="flex items-center gap-3 bg-card py-5 pr-4 text-sm font-medium sm:text-base">
                  <span aria-hidden="true" className="h-5 w-0.5 shrink-0 bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Section labelledBy="why-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col gap-8 lg:col-span-5">
            <SectionHeader id="why-title" eyebrow={t.why.eyebrow} title={t.why.title} intro={t.why.intro} />
            <Photo name="island" alt={dict.images.island} className="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
          <div className="lg:col-span-7">
            <FeatureGrid items={t.why.items} columns={2} />
          </div>
        </div>
      </Section>

      <Section tone="muted" labelledBy="careers-title">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader id="careers-title" eyebrow={t.careers.eyebrow} title={t.careers.title} intro={t.careers.intro} />
            <TextLink href={p(paths.services)}>{t.careers.cta}</TextLink>
          </div>
          <FeatureGrid items={t.careers.items} columns={3} />
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">{t.careers.note}</p>
        </div>
      </Section>

      <Section labelledBy="process-title">
        <div className="flex flex-col gap-12">
          <SectionHeader id="process-title" eyebrow={t.process.eyebrow} title={t.process.title} intro={t.process.intro} />
          <ProcessSteps steps={t.process.steps} stepLabel={dict.common.stepLabel} columns={3} />
          <p className="max-w-3xl border-l-2 border-accent pl-4 text-sm leading-relaxed text-muted-foreground">{t.process.note}</p>
        </div>
      </Section>

      <Section tone="muted" labelledBy="apart-title">
        <div className="flex flex-col gap-10">
          <SectionHeader id="apart-title" eyebrow={t.apart.eyebrow} title={t.apart.title} intro={t.apart.intro} />
          <FeatureGrid items={t.apart.items} columns={4} />
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">{t.apart.note}</p>
        </div>
      </Section>

      <Section tone="muted" labelledBy="life-title">
        <div className="flex flex-col gap-10">
          <SectionHeader id="life-title" eyebrow={t.life.eyebrow} title={t.life.title} intro={t.life.intro} />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {t.life.items.map((item, i) => (
              <li key={item.title} className={i < 2 ? 'flex flex-col gap-4 lg:col-span-3' : 'flex flex-col gap-4 lg:col-span-2'}>
                <Photo
                  name={item.image as ImageKey}
                  alt={dict.images[item.image as ImageKey]}
                  className={i < 2 ? 'aspect-[3/2]' : 'aspect-[4/3]'}
                  sizes={i < 2 ? '(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
                />
                <div>
                  <h3 className="text-lg font-semibold leading-snug">{item.title}</h3>
                  <p className="mt-1 leading-relaxed text-muted-foreground">{item.caption}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section labelledBy="audience-title">
        <div className="flex flex-col gap-10">
          <SectionHeader id="audience-title" eyebrow={t.audience.eyebrow} title={t.audience.title} intro={t.audience.intro} />
          <FeatureGrid items={t.audience.items} columns={4} />
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {t.audience.note}{' '}
            <TextLink href={p(paths.markets)}>{dict.nav.markets}</TextLink>
          </p>
        </div>
      </Section>

      <Section tone="muted" labelledBy="faq-title">
        <div className="grid gap-10 lg:grid-cols-12">
          <SectionHeader id="faq-title" eyebrow={t.faq.eyebrow} title={t.faq.title} className="lg:col-span-4" />
          <div className="lg:col-span-8">
            <Faq items={t.faq.items} />
          </div>
        </div>
      </Section>

      <CtaBand
        title={t.finalCta.title}
        body={t.finalCta.body}
        primary={{ href: p(paths.careers), label: dict.common.discussYourTeam }}
        secondary={{ href: p(paths.howItWorks), label: dict.common.seeHowItWorks }}
      />
    </>
  )
}
