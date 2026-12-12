'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ChevronDown, Moon, Sun, X } from 'lucide-react'
import { useTheme } from 'next-themes'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef, useSyncExternalStore } from 'react'
import { NAVIGATION } from './data'
import { NavigationLinks } from './navigation-links'

function subscribeToHash(notify: () => void) {
  window.addEventListener('hashchange', notify)
  return () => window.removeEventListener('hashchange', notify)
}

function getHash() {
  return window.location.hash
}

export function Header() {
  const dialog = useRef<HTMLDialogElement>(null)
  const { resolvedTheme, setTheme } = useTheme()
  const pathname = usePathname().replace(/\/$/, '') || '/'
  const router = useRouter()
  const hash = useSyncExternalStore(subscribeToHash, getHash, () => null)

  useEffect(() => {
    if (pathname !== '/portfolio') return
    if (hash === '#community') router.replace('/community')
    if (hash === '#favorites') router.replace('/favorites')
  }, [pathname, hash, router])

  const currentHref =
    pathname === '/portfolio'
      ? hash === '#education'
        ? '/portfolio/#education'
        : '/portfolio/#work'
      : pathname === '/bookshelf'
        ? '/favorites'
        : pathname
  const current = NAVIGATION.find(({ href }) => href === currentHref)?.title
  const dark = hash !== null && resolvedTheme === 'dark'
  const links = (
    <NavigationLinks
      current={current}
      onNavigate={() => dialog.current?.close()}
    />
  )

  return (
    <header className="site-width site-header">
      <Link
        href="/"
        aria-label="Vijay’s homepage"
        className="avatar header-pill"
      >
        <Image src="/images/avatar.png" alt="" width={36} height={36} />
      </Link>
      <nav className="desktop-nav header-pill" aria-label="Main">
        {links}
      </nav>
      <button
        className="mobile-nav header-pill"
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <span className="sr-only">Open navigation · </span>
        {current ?? 'Menu'}
        <ChevronDown size={14} aria-hidden="true" />
      </button>
      <dialog
        className="navigation-sheet"
        ref={dialog}
        aria-labelledby="navigation-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
      >
        <div>
          <div className="menu-heading">
            <h2 id="navigation-title">Navigation</h2>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => dialog.current?.close()}
            >
              <X size={20} />
            </button>
          </div>
          <nav aria-label="Mobile">{links}</nav>
        </div>
      </dialog>
      <button
        type="button"
        className="theme-switch header-pill"
        role="switch"
        aria-label="Dark mode"
        aria-checked={dark}
        onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      >
        <span className="switch-knob" aria-hidden="true">
          <Sun size={15} className="light-icon" />
          <Moon size={15} className="dark-icon" />
        </span>
      </button>
    </header>
  )
}
