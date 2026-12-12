import { pageMetadata } from './site'
import {
  faGithub,
  faInstagram,
  faLinkedin,
  faStrava,
  faXTwitter,
} from '@fortawesome/free-brands-svg-icons'
import { Mail } from 'lucide-react'
import Link from 'next/link'
import { ABOUT, SOCIAL_LINKS } from './data'
import { ProfilePhoto } from './profile-photo'

const icons = {
  strava: faStrava,
  instagram: faInstagram,
  x: faXTwitter,
  github: faGithub,
  linkedin: faLinkedin,
}

export const metadata = pageMetadata(
  '/',
  'Vijay | Personal Portfolio',
  'I’m Vijay, based in Paris. I manage learning and safety technology at Danone, run with Outrun and help organize a badminton club.',
)

export default function Home() {
  return (
    <main id="main" className="site-width about-grid">
      <ProfilePhoto />
      <article className="about-bio">
        <h1>{ABOUT.heading}</h1>
        <p>{ABOUT.work}</p>
        <p>
          {ABOUT.running} On weekends, I manage the{' '}
          <Link
            href="/community"
            className="underline underline-offset-4 hover:text-[var(--accent)]"
          >
            largest open-access badminton club in Paris
          </Link>
          .
        </p>
        <p>{ABOUT.interests}</p>
        <p>{ABOUT.invitation}</p>
      </article>
      <aside className="contact-list" aria-label="Social profiles and email">
        <ul>
          {SOCIAL_LINKS.map(({ platform, label, url }) => {
            const [width, height, , , path] = icons[platform].icon
            return (
              <li key={platform}>
                <a href={url} className="contact-row">
                  <svg aria-hidden="true" viewBox={`0 0 ${width} ${height}`}>
                    <path fill="currentColor" d={String(path)} />
                  </svg>
                  {label}
                </a>
              </li>
            )
          })}
        </ul>
        <div className="email-row">
          <a className="contact-row" href={`mailto:${ABOUT.email}`}>
            <Mail aria-hidden="true" />
            {ABOUT.email}
          </a>
        </div>
      </aside>
    </main>
  )
}
