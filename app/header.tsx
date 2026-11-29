'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ChevronDown, Moon, Sun, X } from 'lucide-react'
import { useTheme } from 'next-themes'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ABOUT, NAVIGATION } from './data'

export function Header() {
  const dialog = useRef<HTMLDialogElement>(null)
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname().replace(/\/$/, '') || '/'
  const router = useRouter()
  const [hash, setHash] = useState('')
  useEffect(() => {
    setMounted(true)
    const sync = () => {
      const fragment = window.location.hash
      if (pathname === '/portfolio') {
        if (fragment === '#community') router.replace('/community')
        if (fragment === '#favorites') router.replace('/favorites')
      }
      setHash(fragment)
    }
    sync()
    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
    }
  }, [pathname, router])
  const currentHref =
    pathname === '/portfolio'
      ? pathname + (hash || '#work')
      : pathname === '/bookshelf'
        ? '/favorites'
        : pathname
  const current =
    NAVIGATION.find(({ href }) => href === currentHref)?.title ?? 'Work'
  const dark = mounted && resolvedTheme === 'dark'
  const links = NAVIGATION.map(({ title, href }) => (
    <Link
      key={href}
      href={href}
      aria-current={title === current ? 'location' : undefined}
      onClick={() => {
        setHash(href.includes('#') ? href.slice(href.indexOf('#')) : '')
        dialog.current?.close()
      }}
    >
      {title}
    </Link>
  ))

  return (
    <header className="site-width site-header">
      <Link
        href="/"
        aria-label="Vijay’s homepage"
        className="avatar header-pill"
      >
        <Image src={ABOUT.photo} alt="" width={36} height={36} />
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
        {current}
        <ChevronDown size={14} aria-hidden="true" />
      </button>
      <dialog
        className="navigation-sheet"
        ref={dialog}
        aria-labelledby="navigation-title"
        onClick={(event) => {
          if (
            event.target === dialog.current &&
            !dialog.current?.firstElementChild?.contains(event.target as Node)
          )
            dialog.current?.close()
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
        <span className="switch-knob">
          <Sun size={15} className="light-icon" />
          <Moon size={15} className="dark-icon" />
        </span>
      </button>
    </header>
  )
}
