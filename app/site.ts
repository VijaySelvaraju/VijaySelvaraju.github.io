import type { Metadata } from 'next'
import { ABOUT, PROFILE } from './data'

export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || 'https://vijayselvaraju.github.io/',
)

export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: PROFILE.name,
      title,
      description,
      url: path,
      images: [{ url: ABOUT.photo, alt: ABOUT.photoDescription }],
    },
    twitter: { card: 'summary' },
  }
}
