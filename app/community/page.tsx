import type { Metadata } from 'next'
import { COMMUNITY } from '../data'
import { TimelineRow } from '../portfolio/timeline-row'

export const metadata: Metadata = {
  title: 'Community | Vijay',
}

export default function CommunityPage() {
  return (
    <main className="mx-auto w-full max-w-screen-sm px-6 pt-14 pb-12">
      <h1 className="text-4xl font-medium tracking-tight">Community</h1>
      <ul className="mt-8 space-y-4 border-t border-[var(--hairline)] pt-6">
        {COMMUNITY.map(({ name, role, link, period }) => (
          <TimelineRow
            key={name}
            organization={name}
            detail={role}
            link={link}
            period={period}
          />
        ))}
      </ul>
    </main>
  )
}
