import type { ReactNode } from 'react'

// The masks retain the source artwork's silhouettes and take their ink from the theme.
const symbols: Record<string, ReactNode> = {
  Outrun: <span className="brand-silhouette outrun" />,
  INSEEC: <span className="brand-silhouette inseec" />,
  'IÉSEG School of Management': <span className="brand-silhouette ieseg" />,
  'Be My Eyes': <span className="brand-silhouette be-my-eyes" />,
  Zooniverse: <span className="brand-silhouette zooniverse" />,
  'Paris International Badminton Association': (
    <span className="brand-silhouette piba" />
  ),
  Danone: <span className="brand-silhouette danone-profile" />,
  'Red Bull': <span className="brand-silhouette red-bull-pair" />,
  Delroit: (
    <svg viewBox="0 0 26 26" fill="currentColor">
      <path fillRule="evenodd" d="M4 4h7l8 8-8 8H4l8-8z" />
      <path d="m14 4 9 8-9 8h-3l8-8-8-8z" opacity=".48" />
    </svg>
  ),
  'Karunya University': (
    <svg viewBox="0 0 26 26" fill="currentColor">
      <path
        d="M3 15c3.5-.6 6.8.3 9.2 2v5.2C9.6 20.5 6.4 20 3 20.3zm20 0c-3.5-.6-6.8.3-9.2 2v5.2c2.6-1.7 5.8-2.2 9.2-1.9z"
        opacity=".48"
      />
      <path d="M14 2.5c.2 3.5 3.6 5.3 3.6 8.2 0 2.1-1.7 3.8-4.4 3.8-2.6 0-4.6-1.7-4.6-4.1 0-1.7.9-3.1 2.4-4.7-.1 1.8.2 2.7.9 3.3C12 6.5 14 5 14 2.5z" />
    </svg>
  ),
}

export function OrganizationMark({ organization }: { organization: string }) {
  return (
    <span aria-hidden="true" className="organization-mark">
      {symbols[organization] ?? organization.charAt(0)}
    </span>
  )
}
