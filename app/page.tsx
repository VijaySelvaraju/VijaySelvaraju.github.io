import {
  faGithub,
  faInstagram,
  faLinkedin,
  faStrava,
  faXTwitter,
} from '@fortawesome/free-brands-svg-icons'
import { Mail } from 'lucide-react'
import { ABOUT, SOCIAL_LINKS } from './data'
import { ProfilePhoto } from './profile-photo'

const icons = {
  strava: faStrava,
  instagram: faInstagram,
  x: faXTwitter,
  github: faGithub,
  linkedin: faLinkedin,
}

export default function Home() {
  return (
    <main className="site-width about-grid">
      <ProfilePhoto />
      <article className="about-bio">
        <h1>{ABOUT.heading}</h1>
        {ABOUT.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </article>
      <aside className="contact-list" aria-label="Social profiles and email">
        <ul>
          {SOCIAL_LINKS.map(({ platform, label, url }) => {
            const [width, height, , , path] = icons[platform].icon
            const content = (
              <>
                <svg aria-hidden="true" viewBox={`0 0 ${width} ${height}`}>
                  <path fill="currentColor" d={String(path)} />
                </svg>
                {label}
              </>
            )
            return (
              <li key={platform}>
                {url ? (
                  <a href={url} className="contact-row">
                    {content}
                  </a>
                ) : (
                  <span
                    role="link"
                    aria-disabled="true"
                    title="Profile link pending"
                    className="contact-row"
                  >
                    {content}
                  </span>
                )}
              </li>
            )
          })}
        </ul>
        <div className="email-row">
          {ABOUT.email ? (
            <a className="contact-row" href={`mailto:${ABOUT.email}`}>
              <Mail aria-hidden="true" />
              {ABOUT.email}
            </a>
          ) : (
            <span className="contact-row">
              <Mail aria-hidden="true" />
              Email address pending
            </span>
          )}
        </div>
      </aside>
    </main>
  )
}
