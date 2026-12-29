'use client'

import { useState } from 'react'
import Image from 'next/image'

type EditableImageProps = {
  src?: string | null
  alt: string
  /** Responsive sizes hint, required so large source photos are not shipped to phones. */
  sizes: string
  className?: string
  priority?: boolean
}

const isLoadable = (src?: string | null): src is string => typeof src === 'string' && /^(https?:\/\/|\/(?!\/))/i.test(src)

/**
 * Fills its nearest `relative` parent. Falls back from the optimised image to the
 * original file, then to a lettered tile, so a dead image URL never shows as broken.
 */
export function EditableImage({ src, alt, sizes, className = 'object-cover', priority = false }: EditableImageProps) {
  const [stage, setStage] = useState<'optimised' | 'original' | 'tile'>('optimised')

  if (!isLoadable(src) || stage === 'tile') {
    return (
      <span className="editable-display absolute inset-0 flex items-center justify-center bg-[var(--slot4-accent-soft)] text-5xl text-[var(--slot4-accent)]" aria-hidden="true">
        {alt.trim().charAt(0).toUpperCase() || '·'}
      </span>
    )
  }

  if (stage === 'original') {
    return <img src={src} alt={alt} loading="lazy" onError={() => setStage('tile')} className={`absolute inset-0 h-full w-full ${className}`} />
  }

  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} onError={() => setStage('original')} className={className} />
}
