'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ABOUT } from './data'

export function ProfilePhoto() {
  const [flipped, setFlipped] = useState(false)
  return (
    <button
      type="button"
      className="profile-photo"
      aria-label="Show photo caption"
      aria-describedby="photo-caption"
      aria-pressed={flipped}
      onClick={() => setFlipped(!flipped)}
    >
      <span className="photo-card">
        <span className="photo-face">
          <Image
            preload
            src={ABOUT.photo}
            alt={ABOUT.photoDescription}
            fill
            sizes="(min-width: 1024px) 416px, 288px"
          />
        </span>
        <span className="photo-face photo-back">
          <span id="photo-caption">{ABOUT.photoDescription}</span>
        </span>
      </span>
    </button>
  )
}
