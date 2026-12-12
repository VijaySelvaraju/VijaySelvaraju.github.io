import Link from 'next/link'

export const metadata = { title: 'Page not found | Vijay' }

export default function NotFound() {
  return (
    <main id="main" className="mx-auto w-full max-w-screen-sm px-6 pt-14 pb-12">
      <h1 className="text-4xl font-medium tracking-tight">Page not found</h1>
      <p className="mt-6 text-[var(--muted)]">
        That link may be out of date.{' '}
        <Link
          href="/"
          className="underline underline-offset-4 hover:text-[var(--accent)]"
        >
          Back to the homepage
        </Link>
      </p>
    </main>
  )
}
