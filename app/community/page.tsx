import { pageMetadata } from '../site'
import { ChevronDown } from 'lucide-react'
import { COMMUNITY } from '../data'
import { TimelineRow } from '../portfolio/timeline-row'

export const metadata = pageMetadata(
  '/community/',
  'Community | Vijay',
  'Running with Outrun, organizing badminton in Paris and my past volunteer work.',
)

export default function CommunityPage() {
  return (
    <main id="main" className="mx-auto w-full max-w-screen-sm px-6 pt-14 pb-12">
      <h1 className="text-4xl font-medium tracking-tight">Community</h1>
      {COMMUNITY.map(({ title, entries, collapsed }) => {
        const timeline = (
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
        )

        return collapsed ? (
          <details
            key={title}
            className="group mt-8 border-t border-[var(--hairline)] pt-4"
          >
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between text-lg font-medium hover:text-[var(--accent)] [&::-webkit-details-marker]:hidden">
              {title}
              <ChevronDown
                size={20}
                aria-hidden="true"
                className="group-open:rotate-180"
              />
            </summary>
            {timeline}
          </details>
        ) : (
          <section
            key={title}
            className="mt-8 border-t border-[var(--hairline)] pt-6"
          >
            <h2 className="text-lg font-medium">{title}</h2>
            {timeline}
          </section>
        )
      })}
    </main>
  )
}
