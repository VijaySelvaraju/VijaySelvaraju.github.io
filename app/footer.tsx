import { NavigationLinks } from './navigation-links'
import { PROFILE } from './data'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-width footer-inner">
        <nav aria-label="Footer">
          <NavigationLinks />
        </nav>
        <p>
          © {new Date().getFullYear()} {PROFILE.name}.
        </p>
      </div>
    </footer>
  )
}
