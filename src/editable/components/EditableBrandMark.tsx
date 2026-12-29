/** The site logo mark. public/favicon.* and apple-icon.png are rendered from this same drawing. */
export function EditableBrandMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={`shrink-0 ${className}`} aria-hidden="true" focusable="false">
      <rect width="64" height="64" fill="#232323" />
      <path
        fill="#f8f5f1"
        d="M32 17C27 11.5 13.5 10 11.5 22.5C10 32 14.7 36 16.7 43.5C18.3 49.5 18.6 55.5 23 55.5C28 55.5 26 41.5 32 41.5C38 41.5 36 55.5 41 55.5C45.4 55.5 45.7 49.5 47.3 43.5C49.3 36 54 32 52.5 22.5C50.5 10 37 11.5 32 17Z"
      />
    </svg>
  )
}
