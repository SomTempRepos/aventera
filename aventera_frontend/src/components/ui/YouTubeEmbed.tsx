import { useState, type MouseEvent } from 'react'
import { Play } from 'lucide-react'

interface YouTubeEmbedProps {
  youtubeId: string
  title: string
  className?: string
}

export function YouTubeEmbed({ youtubeId, title, className }: YouTubeEmbedProps) {
  const [playing, setPlaying] = useState(false)

  if (playing) {
    return (
      <iframe
        className={`h-full w-full ${className ?? ''}`}
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    )
  }

  const handlePlay = (event: MouseEvent<HTMLButtonElement>) => {
    // Prevents a click from also triggering a parent <Link>/card navigation
    // when this embed sits inside a clickable card.
    event.preventDefault()
    event.stopPropagation()
    setPlaying(true)
  }

  return (
    <button
      type="button"
      onClick={handlePlay}
      aria-label={`Play video: ${title}`}
      className={`group/play relative block h-full w-full overflow-hidden bg-surface-2 ${className ?? ''}`}
    >
      <img
        src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
        alt={title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover/play:scale-105"
      />
      <span className="absolute inset-0 bg-charcoal/35 transition-colors duration-250 group-hover/play:bg-charcoal/15" />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-crimson text-charcoal shadow-hover transition-transform duration-250 group-hover/play:scale-110">
          <Play size={22} fill="currentColor" className="ml-0.5" />
        </span>
      </span>
    </button>
  )
}
