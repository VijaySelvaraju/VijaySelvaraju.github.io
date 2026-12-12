import { pageMetadata } from '../site'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { books, currentlyReading } from './books'
import { ReadingShelf } from './reading-shelf'

export const metadata = pageMetadata(
  '/bookshelf/',
  'Bookshelf | Vijay',
  'Books I’ve read, with ratings, tags and selected highlights. Search by title or author.',
)

export default function BookshelfPage() {
  return (
    <main id="main" className="mx-auto w-full max-w-4xl px-6 pt-14 pb-12">
      <Link
        href="/favorites#books"
        className="mb-4 inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--accent)]"
      >
        <ArrowLeft size={15} aria-hidden="true" /> Back to Favorites
      </Link>
      <h1 className="text-4xl font-medium tracking-tight">Bookshelf</h1>
      {currentlyReading && (
        <section
          aria-label="Currently reading"
          className="mt-6 border-y border-[var(--hairline)] py-4"
        >
          <h2 className="text-sm text-[var(--muted)]">Currently reading</h2>
          <a
            className="text-xl underline underline-offset-4"
            href={currentlyReading.link}
          >
            {currentlyReading.title}
          </a>
          <p>{currentlyReading.author}</p>
        </section>
      )}
      <ReadingShelf books={books} />
    </main>
  )
}
