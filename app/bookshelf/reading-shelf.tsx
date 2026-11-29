'use client'

import { useState } from 'react'
import Image from 'next/image'
import { BookOpen, Grid2X2, List } from 'lucide-react'
import type { Book } from './books'

export function ReadingShelf({ books }: { books: Book[] }) {
  const [query, setQuery] = useState('')
  const [tag, setTag] = useState('')
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [withNotes, setWithNotes] = useState(false)
  const term = query.trim().toLocaleLowerCase()
  const tags = [...new Set(books.flatMap((book) => book.tags ?? []))].sort()
  const visible = books.filter(
    (book) =>
      (!withNotes || book.review || book.highlight) &&
      (!tag || book.tags?.includes(tag)) &&
      `${book.title} ${book.author}`.toLocaleLowerCase().includes(term),
  )

  return (
    <section aria-label="Finished books" className="mt-7">
      <div className="space-y-3 border-y border-[var(--hairline)] py-4">
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search by title or author"
            placeholder="Search by title or author"
            className="min-w-0 flex-[1_1_15rem] rounded-lg border border-[var(--hairline)] bg-[var(--pill)] px-3 py-2 text-sm"
          />
          <div role="group" aria-label="Bookshelf view" className="shelf-view">
            <button
              type="button"
              aria-pressed={view === 'grid'}
              onClick={() => setView('grid')}
            >
              <Grid2X2 size={15} aria-hidden="true" /> Grid
            </button>
            <button
              type="button"
              aria-pressed={view === 'list'}
              onClick={() => setView('list')}
            >
              <List size={16} aria-hidden="true" /> List
            </button>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
          <select
            aria-label="Filter by tag"
            value={tag}
            onChange={(event) => setTag(event.target.value)}
            className="max-w-full rounded-lg border border-[var(--hairline)] bg-[var(--pill)] px-2 py-1.5"
          >
            <option value="">All tags</option>
            {tags.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={withNotes}
              onChange={(event) => setWithNotes(event.target.checked)}
            />
            With reviews or highlights
          </label>
        </div>
      </div>
      <p aria-live="polite" className="my-4 text-sm text-[var(--muted)]">
        {visible.length === books.length
          ? `${books.length} books read`
          : `${visible.length} of ${books.length} books`}
      </p>
      {visible.length === 0 && <p>No books match these filters.</p>}
      <ul className="reading-shelf" data-view={view}>
        {visible.map((book) => (
          <li key={book.link}>
            <div className="shelf-cover" aria-hidden="true">
              {book.cover ? (
                <Image src={book.cover} alt="" fill unoptimized />
              ) : (
                <BookOpen size={24} />
              )}
            </div>
            <div className="shelf-book">
              <h2>
                <a
                  href={book.link}
                  className="leading-snug font-medium hover:underline"
                >
                  {book.title}
                </a>
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">{book.author}</p>
              {book.rating != null && (
                <p
                  className="mt-1.5 text-sm text-[var(--muted)]"
                  aria-label={`My rating: ${book.rating} out of 5`}
                >
                  <span aria-hidden="true">★ </span>
                  {book.rating} / 5
                </p>
              )}
              {view === 'list' && !!book.tags?.length && (
                <p className="mt-1.5 text-xs text-[var(--muted)]">
                  {book.tags.join(' · ')}
                </p>
              )}
              {(book.review || book.highlight) && (
                <details className="mt-3 text-sm">
                  <summary className="cursor-pointer underline underline-offset-4">
                    {book.review ? 'Read my review' : 'Read highlight'}
                  </summary>
                  {book.review && (
                    <p className="mt-3 whitespace-pre-line">{book.review}</p>
                  )}
                  {book.highlight && (
                    <figure className="mt-3">
                      <blockquote>“{book.highlight.quote}”</blockquote>
                      <figcaption className="mt-2 text-xs text-[var(--muted)]">
                        {book.author} · Kindle location{' '}
                        {book.highlight.location}
                      </figcaption>
                    </figure>
                  )}
                </details>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
