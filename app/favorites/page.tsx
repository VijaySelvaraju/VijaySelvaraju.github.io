import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { FAVORITES, type Favorite } from '../data'

export const metadata: Metadata = {
  title: 'Favorites | Vijay',
}

export default function FavoritesPage() {
  const categories: { id: string; title: string; picks: Favorite[] }[] = [
    { id: 'books', title: 'Books', picks: FAVORITES.books },
    { id: 'podcasts', title: 'Podcasts', picks: FAVORITES.podcasts },
  ]
  if (FAVORITES.currentSong) {
    categories.push({
      id: 'song',
      title: 'Current favorite song',
      picks: [FAVORITES.currentSong],
    })
  }

  return (
    <main className="mx-auto w-full max-w-screen-sm px-6 pt-14 pb-12">
      <h1 className="mb-8 text-4xl font-medium tracking-tight">Favorites</h1>
      {categories.map(({ id, title, picks }) => (
        <section
          key={id}
          aria-labelledby={id}
          className="border-t border-[var(--hairline)] py-6"
        >
          <h2 id={id} tabIndex={-1} className="scroll-mt-6 text-lg font-medium">
            {title}
          </h2>
          {picks.length > 0 && (
            <ul className="mt-3 space-y-2 text-sm">
              {picks.map(({ title, creator, link, feed, note }) => (
                <li key={JSON.stringify([title, creator])}>
                  {link ? (
                    <a
                      href={link}
                      className="underline decoration-zinc-400 underline-offset-4 hover:decoration-current"
                    >
                      {title}
                    </a>
                  ) : (
                    title
                  )}
                  {creator && (
                    <span className="text-[var(--muted)]"> · {creator}</span>
                  )}
                  {feed && (
                    <a
                      className="ml-2 text-xs underline underline-offset-4"
                      href={feed}
                      aria-label={`RSS feed for ${title}`}
                    >
                      RSS
                    </a>
                  )}
                  {note && <p className="text-[var(--muted)]">{note}</p>}
                </li>
              ))}
            </ul>
          )}
          {id === 'books' && (
            <Link
              href="/bookshelf"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--hairline)] px-4 py-2 text-sm font-medium hover:text-[var(--accent)]"
            >
              Browse my bookshelf <ArrowRight size={15} aria-hidden="true" />
            </Link>
          )}
        </section>
      ))}
    </main>
  )
}
