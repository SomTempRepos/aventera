import type { LucideIcon } from 'lucide-react'
import {
  Film,
  Scissors,
  Wand2,
  Share2,
} from 'lucide-react'

export interface ServiceVideo {
  type: 'video'
  /** The 11-character ID from the YouTube URL, e.g. youtube.com/watch?v=THIS_PART */
  youtubeId: string
  title: string
}

export interface ServiceImage {
  type: 'image'
  /** Path under /public, e.g. '/images/services/long-form-podcast-editing.jpg' */
  src: string
  alt: string
}

export type ServiceMediaData = ServiceVideo | ServiceImage

export interface Service {
  slug: string
  category: string
  thumbnailVariant: number
  title: string
  summary: string
  icon: LucideIcon
  overview: string
  deliverables: string[]
  idealFor: string
  format: string
  /**
   * Optional photo or YouTube video for the card + service page.
   * Leave unset and the card falls back to the abstract SVG thumbnail.
   *
   * Video example:
   *   media: { type: 'video', youtubeId: 'dQw4w9WgXcQ', title: 'Sample edit' }
   * Photo example:
   *   media: { type: 'image', src: '/images/services/long-form-podcast-editing.jpg', alt: 'Editing timeline' }
   */
  media?: ServiceMediaData
}

export const services: Service[] = [
  {
    slug: 'long-form-podcast-editing',
    category: 'Edit',
    thumbnailVariant: 0,
    title: 'Long-Form & Podcast Editing',
    summary:
      'Raw footage and recordings, cut into videos your audience actually finishes.',
    icon: Film,
    overview:
      'From single-camera YouTube videos to multi-guest podcast recordings, we handle the full long-form edit — pacing, structure, and polish — so every upload feels tight, on-brand, and ready to publish.',
    deliverables: [
      'Full edit: trims, pacing, and story structure',
      'Multi-cam sync and switching for podcast recordings',
      'Color correction and audio cleanup',
      'B-roll, on-screen graphics, and chapter markers',
    ],
    idealFor: 'YouTubers and podcasters publishing weekly long-form episodes who need a consistent, dedicated editor.',
    format: 'Per-video or monthly retainer',
  },
  {
    slug: 'shorts-reels-clipping',
    category: 'Clip',
    thumbnailVariant: 1,
    title: 'Shorts, Reels & TikTok Clipping',
    summary:
      'One long recording becomes a week of scroll-stopping vertical clips.',
    icon: Scissors,
    overview:
      'We watch the full episode or video, pull the moments that actually land, and reframe them into vertical, caption-driven clips built for how Shorts, Reels, and TikTok are actually watched — sound off, thumb ready to scroll.',
    deliverables: [
      'Moment-picking from full-length source footage',
      'Vertical reframing and platform-safe aspect ratios',
      'Animated, on-brand captions',
      'Hook-first opens built to stop the scroll',
    ],
    idealFor: 'Creators and podcasters who want their long-form content working harder across TikTok, Shorts, and Reels.',
    format: 'Subscription, delivered in weekly batches',
  },
  {
    slug: 'motion-graphics-color-sound',
    category: 'Polish',
    thumbnailVariant: 2,
    title: 'Motion Graphics, Color & Sound',
    summary:
      'The finishing layer that makes a video feel professional, not just cut together.',
    icon: Wand2,
    overview:
      'Titles, transitions, color, and sound are what separate a rough cut from something that feels intentional. This is a dedicated finishing pass — layered on top of any edit — for creators who want their channel to look and sound like a step up.',
    deliverables: [
      'Animated titles, lower-thirds, and callouts',
      'Custom transitions and light VFX',
      'Color grading for a consistent channel look',
      'Audio mixing, mastering, and noise cleanup',
    ],
    idealFor: 'Channels ready to move past template presets and build a distinct, recognizable visual identity.',
    format: 'Add-on to any editing package, or standalone',
  },
  {
    slug: 'multi-platform-publishing',
    category: 'Publish',
    thumbnailVariant: 3,
    title: 'Multi-Platform Publishing & Management',
    summary:
      'Upload once — we format, schedule, and publish it everywhere your audience is.',
    icon: Share2,
    overview:
      'Editing is half the job; getting it live everywhere, correctly formatted, on schedule, is the other half. We handle publishing across YouTube, Instagram, Facebook, TikTok, and LinkedIn — so nothing sits finished on a hard drive.',
    deliverables: [
      'Platform-specific formatting and aspect ratios',
      'Upload scheduling across YouTube, Instagram, Facebook, TikTok, and LinkedIn',
      'Thumbnail design, titles, and metadata/SEO',
      'Monthly performance reporting across platforms',
    ],
    idealFor: 'Creators juggling multiple platforms who want one team handling distribution end to end.',
    format: 'Retainer, ongoing',
  },
]

export function getServiceBySlug(slug: string | undefined) {
  return services.find((service) => service.slug === slug)
}
