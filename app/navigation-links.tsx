import Link from 'next/link'
import { NAVIGATION } from './data'

export function NavigationLinks({
  current,
  onNavigate,
}: {
  current?: string
  onNavigate?: () => void
}) {
  return NAVIGATION.map(({ title, href }) => {
    // Native fragments keep the browser's focus, history and hashchange in sync.
    const Anchor = href.includes('#') ? 'a' : Link
    return (
      <Anchor
        key={href}
        href={href}
        aria-current={title === current ? 'location' : undefined}
        onClick={onNavigate}
      >
        {title}
      </Anchor>
    )
  })
}
