import { useState } from 'react'
import { ImageIcon } from 'lucide-react'

/**
 * Renders a real photo if it exists at `src`. Until you drop the file in,
 * it shows a styled placeholder naming the exact file to add — so the site
 * looks intentional on day one and upgrades itself the moment you add photos.
 */
export default function SmartImage({ src, alt, label, compact = false, className = '' }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-1 overflow-hidden bg-gradient-to-br from-navy-800 to-navy-700 text-mist-100/70 ${className}`}
      >
        <ImageIcon className="h-[35%] w-[35%] min-h-3 min-w-3 opacity-60" strokeWidth={1.5} />
        {!compact && (
          <span className="px-2 text-center text-[10px] font-medium leading-tight tracking-wide opacity-70">
            {label || 'Add photo'}
          </span>
        )}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
      loading="lazy"
    />
  )
}
