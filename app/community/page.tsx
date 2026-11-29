import type { Metadata } from 'next'
import { COMMUNITY } from '../data'
import { TimelineRow } from '../portfolio/timeline-row'

export const metadata: Metadata = {
  title: 'Community | Vijay',
}

export default function CommunityPage() {
  const groups = COMMUNITY.map(({ title, entries }) => ({
    title,
    entries: entries.filter(({ hidden }) => !hidden),
  })).filter(({ entries }) => entries.length > 0)

  return (
    <main className="mx-auto w-full max-w-screen-sm px-6 pt-14 pb-12">
      <h1 className="text-4xl font-medium tracking-tight">Community</h1>
      {groups.map(({ title, entries }) => (
        <section
          key={title}
          className="mt-8 border-t border-[var(--hairline)] pt-6"
        >
          <h2 className="text-lg font-medium">{title}</h2>
          <ul className="mt-4 space-y-4">
            {entries.map(({ name, role, link, period }) => (
              <TimelineRow
                key={name}
                organization={name}
                detail={role}
                link={link}
                period={period}
              />
            ))}
          </ul>
        </section>
      ))}
    </main>
  )
}
