import type { Service } from '@/data/services'
import { ServiceThumbnail } from './ServiceThumbnail'
import { YouTubeEmbed } from './YouTubeEmbed'

interface ServiceMediaProps {
  service: Service
  className?: string
}

export function ServiceMedia({ service, className }: ServiceMediaProps) {
  const { media } = service

  if (media?.type === 'video') {
    return <YouTubeEmbed youtubeId={media.youtubeId} title={media.title} className={className} />
  }

  if (media?.type === 'image') {
    return (
      <img
        src={media.src}
        alt={media.alt}
        loading="lazy"
        className={`h-full w-full object-cover ${className ?? ''}`}
      />
    )
  }

  return (
    <div className={`flex h-full w-full items-center justify-center p-4 ${className ?? ''}`}>
      <ServiceThumbnail variant={service.thumbnailVariant} />
    </div>
  )
}
