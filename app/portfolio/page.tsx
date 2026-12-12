import { pageMetadata } from '../site'
import type { ReactNode } from 'react'
import { EDUCATION, PROFILE, SECTIONS, WORK_EXPERIENCE } from '../data'
import { HeroTerrain } from '../hero-terrain'
import { TimelineRow } from './timeline-row'

export const metadata = pageMetadata(
  '/portfolio/',
  'Work and Education | Vijay',
  'My work in HR technology at Danone and Red Bull, earlier roles, and studies in business and computer science.',
)

export default function Personal() {
  const entries: Record<(typeof SECTIONS)[number]['id'], ReactNode[]> = {
    work: WORK_EXPERIENCE.map((job) => (
      <TimelineRow
        key={`${job.company}-${job.title}-${job.period}`}
        organization={job.company}
        title={job.title}
        detail={[job.title && job.company, job.location]
          .filter(Boolean)
          .join(' · ')}
        period={job.period}
      />
    )),
    education: EDUCATION.map(({ school, degree, period }) => (
      <TimelineRow
        key={school}
        organization={school}
        title={degree}
        detail={school}
        period={period}
      />
    )),
  }

  return (
    <main id="main" className="mx-auto w-full max-w-screen-sm px-6">
      <h1 className="mt-14 text-4xl font-medium tracking-tight sm:mt-16">
        {PROFILE.intro}
      </h1>
      <HeroTerrain />
      {SECTIONS.map(({ id, title, description }) => (
        <section
          key={id}
          aria-labelledby={id}
          className="portfolio-section border-t border-zinc-200/80 py-8 dark:border-zinc-800"
        >
          <h2 id={id} tabIndex={-1} className="scroll-mt-6 text-lg font-medium">
            {title}
          </h2>
          {entries[id].length ? (
            <ul className="mt-4 space-y-4">{entries[id]}</ul>
          ) : (
            <p className="mt-1 text-zinc-600 dark:text-zinc-400">
              {description}
            </p>
          )}
        </section>
      ))}
    </main>
  )
}
