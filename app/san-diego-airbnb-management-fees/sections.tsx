import Link from 'next/link'
import { Hero } from '@/components/sections/hero'
import { SectionHeading } from '@/components/section-heading'
import { SiteButton } from '@/components/site-button'
import { ContentSection, FeatureCard } from '@/components/sections/content-section'
import { AIRBNB_PROFILE_HREF, BOOK_A_CALL_HREF, FREE_INCOME_REPORT_HREF } from '@/lib/site-config'
import { feesContent as c, feesFAQs, type ContentItem } from './content'

function CTAButtons({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
      <SiteButton href={FREE_INCOME_REPORT_HREF}>{c.cta.primary}</SiteButton>
      <SiteButton href={BOOK_A_CALL_HREF} variant="secondary" dark={dark} target="_blank">
        {c.cta.secondary}
      </SiteButton>
    </div>
  )
}

function Cards({ items }: { items: ContentItem[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(item => (
        <FeatureCard key={item.title} title={item.title}>
          {item.body}
        </FeatureCard>
      ))}
    </div>
  )
}

export function FeesHero() {
  return (
    <>
      <div id="top" tabIndex={-1}>
        <div className="bg-navy-deep px-6 py-20 text-center text-primary-foreground">
          <div className="mx-auto max-w-4xl space-y-6">
            <p className="text-xs font-medium uppercase tracking-wide text-gold">{c.hero.eyebrow}</p>
            <h1 className="font-headline text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">{c.hero.title}</h1>
          </div>
        </div>
      </div>
      <div className="bg-navy-deep/5 py-8">
        <nav aria-label="Breadcrumb" className="mx-auto flex max-w-7xl flex-wrap gap-2 px-6 text-sm">
          <Link href="/" className="underline underline-offset-4">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/san-diego-vacation-rental-management" className="underline underline-offset-4">
            San Diego Vacation Rental Management
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">San Diego Airbnb Management Fees</span>
        </nav>
      </div>
    </>
  )
}

export function FeesShortAnswer() {
  return (
    <ContentSection>
      <div className="mx-auto max-w-4xl">
        <SectionHeading accent={c.shortAnswer.eyebrow} title="" />
        <div className="mt-6 space-y-6">
          {c.shortAnswer.body.map(paragraph => (
            <p key={paragraph} className="text-lg leading-relaxed text-navy-deep">
              {paragraph}
            </p>
          ))}
          <p className="text-sm leading-relaxed text-muted-foreground italic">{c.shortAnswer.disclaimer}</p>
        </div>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <CTAButtons />
        </div>
      </div>
    </ContentSection>
  )
}

export function FeesTable() {
  return (
    <ContentSection muted>
      <div className="mx-auto max-w-4xl">
        <SectionHeading accent={c.fees.eyebrow} title="" />
        <div className="mt-6 overflow-hidden rounded-xl border border-border bg-card text-card-foreground">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">{c.fees.eyebrow}</caption>
            <thead className="bg-navy-deep text-primary-foreground">
              <tr>
                {c.fees.headers.map(header => (
                  <th key={header} scope="col" className="p-6">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.fees.rows.map(([label, value]) => (
                <tr key={label} className="border-t border-border">
                  <th scope="row" className="p-6 font-medium">
                    {label}
                  </th>
                  <td className="p-6 leading-relaxed text-muted-foreground">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-center text-sm leading-relaxed text-muted-foreground">{c.fees.footer}</p>
      </div>
    </ContentSection>
  )
}

export function FeesIncluded() {
  return (
    <ContentSection>
      <div className="mx-auto max-w-5xl">
        <SectionHeading accent={c.included.eyebrow} title="" />
        <p className="mt-4 text-center text-lg leading-relaxed text-muted-foreground">{c.included.description}</p>
        <div className="mt-8 overflow-hidden rounded-xl border border-border bg-card text-card-foreground">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">{c.included.eyebrow}</caption>
            <thead className="bg-navy-deep text-primary-foreground">
              <tr>
                {c.included.headers.map(header => (
                  <th key={header} scope="col" className="p-6">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.included.rows.map(([service, included]) => (
                <tr key={service} className="border-t border-border">
                  <th scope="row" className="p-6 font-medium leading-relaxed">
                    {service}
                  </th>
                  <td className="p-6 leading-relaxed text-muted-foreground">{included}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ContentSection>
  )
}

export function FeesSeparate() {
  return (
    <ContentSection muted>
      <div className="mx-auto max-w-5xl">
        <SectionHeading accent={c.separate.eyebrow} title="" />
        <p className="mt-4 text-center text-lg leading-relaxed text-muted-foreground">{c.separate.description}</p>
        <div className="mt-8">
          <Cards items={c.separate.items} />
        </div>
      </div>
    </ContentSection>
  )
}

export function FeesPlatformFees() {
  return (
    <ContentSection>
      <div className="mx-auto max-w-5xl">
        <SectionHeading accent={c.platformFees.eyebrow} title={c.platformFees.title} />
        <div className="mt-6 space-y-6">
          {c.platformFees.body.map(paragraph => (
            <p key={paragraph} className="text-center text-lg leading-relaxed text-navy-deep">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {c.platformFees.items.map(item => (
            <div key={item.title} className="rounded-xl border border-border bg-card p-6 text-card-foreground">
              <h3 className="font-headline text-lg font-semibold text-navy-deep">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              <p className="mt-3 text-xs leading-relaxed">
                <a href={item.source.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  {item.source.label}
                </a>
              </p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm leading-relaxed text-muted-foreground italic">{c.platformFees.disclaimer}</p>
      </div>
    </ContentSection>
  )
}

export function FeesNetExample() {
  return (
    <ContentSection muted>
      <div className="mx-auto max-w-5xl">
        <SectionHeading accent={c.netExample.eyebrow} title={c.netExample.title} />
        <p className="mt-4 text-center text-sm font-medium text-gold-dark">{c.netExample.disclaimer}</p>
        <p className="mt-4 text-center text-lg leading-relaxed text-navy-deep">{c.netExample.intro}</p>
        <div className="mt-8 overflow-hidden rounded-xl border border-border bg-card text-card-foreground">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">{c.netExample.title}</caption>
            <thead className="bg-navy-deep text-primary-foreground">
              <tr>
                <th scope="col" className="p-6">Item</th>
                <th scope="col" className="p-6">Amount</th>
              </tr>
            </thead>
            <tbody>
              {c.netExample.example.map(row => (
                <tr key={row.label} className="border-t border-border">
                  <th scope="row" className={`p-6 ${row.strong ? 'font-bold text-navy-deep' : 'font-medium'}`}>
                    <div>{row.label}</div>
                    {row.note && <div className="mt-1 text-xs font-normal text-muted-foreground">{row.note}</div>}
                  </th>
                  <td className={`p-6 ${row.strong ? 'font-bold text-navy-deep' : 'text-muted-foreground'}`}>{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 space-y-4 text-center">
          <p className="text-sm leading-relaxed text-muted-foreground">
            {c.netExample.blendedNote.split('San Diego Airbnb income guide').map((part, i, arr) => {
              if (i < arr.length - 1) {
                return (
                  <span key={i}>
                    {part}
                    <Link href={c.netExample.incomeGuideLink} className="underline underline-offset-4">
                      {c.netExample.incomeGuideLinkText}
                    </Link>
                  </span>
                )
              }
              return <span key={i}>{part}</span>
            })}
          </p>
          <ul className="flex flex-wrap justify-center gap-6 text-xs">
            {c.netExample.sources.map(source => (
              <li key={source.href}>
                <a href={source.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </ContentSection>
  )
}

export function FeesCompare() {
  return (
    <ContentSection>
      <div className="mx-auto max-w-4xl">
        <SectionHeading accent={c.compare.eyebrow} title={c.compare.title} />
        <ol className="mt-8 space-y-3 text-lg leading-relaxed text-navy-deep">
          {c.compare.questions.map((question, index) => (
            <li key={question}>
              {index + 1}. {question}
            </li>
          ))}
        </ol>
      </div>
    </ContentSection>
  )
}

export function FeesMislead() {
  return (
    <ContentSection muted>
      <div className="mx-auto max-w-4xl">
        <SectionHeading accent={c.mislead.eyebrow} title="" />
        <p className="mt-4 text-center text-lg leading-relaxed text-navy-deep">{c.mislead.body}</p>
      </div>
    </ContentSection>
  )
}

export function FeesSanDiegoSpecifics() {
  return (
    <ContentSection>
      <div className="mx-auto max-w-4xl">
        <SectionHeading accent={c.sanDiegoSpecifics.eyebrow} title="" />
        <div className="mt-6 space-y-6">
          {c.sanDiegoSpecifics.body.map(paragraph => (
            <p key={paragraph} className="text-lg leading-relaxed text-navy-deep">
              {paragraph.split('San Diego regulations guide').map((part, i, arr) => {
                if (i < arr.length - 1) {
                  return (
                    <span key={i}>
                      {part}
                      <Link href={c.sanDiegoSpecifics.regulationsLink} className="underline underline-offset-4">
                        San Diego regulations guide
                      </Link>
                    </span>
                  )
                }
                return <span key={i}>{part}</span>
              })}
            </p>
          ))}
        </div>
      </div>
    </ContentSection>
  )
}

export function FeesSwitching() {
  return (
    <ContentSection muted>
      <div className="mx-auto max-w-4xl">
        <SectionHeading accent={c.switching.eyebrow} title="" />
        <p className="mt-4 text-center text-lg leading-relaxed text-navy-deep">
          {c.switching.body.split('how switching works').map((part, i, arr) => {
            if (i === 0) {
              return (
                <span key={i}>
                  {part.replace('Read ', '')}
                  <Link href={c.switching.switchLink} className="underline underline-offset-4">
                    {c.switching.switchLinkText}
                  </Link>
                </span>
              )
            }
            return (
              <span key={i}>
                {part.split('free income report').map((innerPart, j, innerArr) => {
                  if (j < innerArr.length - 1) {
                    return (
                      <span key={j}>
                        {innerPart}
                        <Link href={FREE_INCOME_REPORT_HREF} className="underline underline-offset-4">
                          {c.switching.incomeReportLinkText}
                        </Link>
                      </span>
                    )
                  }
                  return <span key={j}>{innerPart}</span>
                })}
              </span>
            )
          })}
        </p>
      </div>
    </ContentSection>
  )
}

export function FeesProof() {
  return (
    <ContentSection>
      <div className="mx-auto max-w-4xl">
        <SectionHeading accent={c.proof.eyebrow} title="" />
        <ul className="mx-auto mt-6 flex max-w-7xl flex-wrap justify-center gap-6 text-sm">
          {c.proof.items.map((item, index) => (
            <li key={item}>
              {index === 2 ? (
                <a href={AIRBNB_PROFILE_HREF} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  {item}
                </a>
              ) : (
                item
              )}
            </li>
          ))}
        </ul>
      </div>
    </ContentSection>
  )
}

export function FeesFAQ() {
  return (
    <ContentSection muted id="faq">
      <SectionHeading accent="FAQ" title="" />
      <div className="mx-auto flex max-w-4xl flex-col gap-4">
        {feesFAQs.map((faq, index) => (
          <details key={faq.question} open={index === 0} className="rounded-xl border border-border bg-card text-card-foreground">
            <summary className="cursor-pointer p-6 font-headline text-lg font-semibold text-navy-deep">{faq.question}</summary>
            <div className="flex flex-col gap-4 px-6 pb-6">
              {faq.paragraphs.map((p, pIndex) => (
                <p key={p} className="leading-relaxed text-muted-foreground">
                  {p}
                  {faq.link && pIndex === faq.paragraphs.length - 1 && (
                    <>
                      {' '}
                      <a href={faq.link.href} className="underline underline-offset-4">
                        {faq.link.text}
                      </a>
                      .
                    </>
                  )}
                </p>
              ))}
            </div>
          </details>
        ))}
        <ul className="flex flex-wrap gap-6 text-sm">
          {c.sources.map(source => (
            <li key={source.href}>
              <a href={source.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </ContentSection>
  )
}

export function FeesClosing() {
  return (
    <ContentSection id="start" dark>
      <SectionHeading accent={c.closing.eyebrow} title={c.closing.title} dark />
      <div className="mx-auto mt-8 flex max-w-3xl flex-col items-center gap-6 text-center">
        <CTAButtons dark />
      </div>
    </ContentSection>
  )
}
