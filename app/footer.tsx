import Link from 'next/link'
import { NAVIGATION, PROFILE } from './data'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-width footer-inner">
        <nav aria-label="Footer">
          {NAVIGATION.map(({ title, href }) => (
            <Link key={href} href={href}>
              {title}
            </Link>
          ))}
        </nav>
        <p>
          © {new Date().getFullYear()} {PROFILE.name}.
        </p>
      </div>
    </footer>
  )
}
