export interface Client {
  name: string
  /** Optional logo path under /public, e.g. '/images/logos/the-wanderlog.png'. Falls back to a text wordmark. */
  logo?: string
}

// Placeholder channel/podcast names — set as plain text so no external
// logo assets are required. Swap in real client names/logos once known.
export const clients: Client[] = [
  { name: 'The Wanderlog' },
  { name: 'Offbeat Radio' },
  { name: 'North & Nomad' },
  { name: 'Late Cut' },
  { name: 'Circuit Breakers' },
  { name: 'Trailhead Media' },
  { name: 'Afterhours FM' },
  { name: 'Pixel & Pen' },
]
