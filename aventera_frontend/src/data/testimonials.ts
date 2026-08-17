export interface Testimonial {
  quote: string
  name: string
  title: string
  /** Optional headshot path under /public, e.g. '/images/testimonials/name.jpg'. Falls back to initials. */
  photo?: string
}

// Placeholder quotes and names — swap in real creator testimonials once available.
export const testimonials: Testimonial[] = [
  {
    quote:
      'They learned our pacing in the first two episodes and never made us sound like a generic podcast after that.',
    name: 'Dana Whitfield',
    title: 'Host, Late Cut',
  },
  {
    quote:
      'One upload now turns into a long-form video plus a week of Shorts, and it all goes out on schedule without me touching it.',
    name: 'Marcus Iyer',
    title: 'Creator, North & Nomad',
  },
  {
    quote:
      'Fast, honest about what would and would not work for a channel our size, and the clips actually match how we talk.',
    name: 'Priya Ostrander',
    title: 'Co-Host, Circuit Breakers',
  },
  {
    quote:
      'Having someone else handle formatting and scheduling across four platforms got us back three afternoons a week.',
    name: 'Tomas Reyes',
    title: 'Founder, Trailhead Media',
  },
  {
    quote:
      'We have tried three editing services. Aventera is the only one that stuck around long enough to actually learn our style.',
    name: 'Elena Farkas',
    title: 'Host, Offbeat Radio',
  },
]
