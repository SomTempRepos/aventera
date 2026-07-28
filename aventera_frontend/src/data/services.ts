import type { LucideIcon } from 'lucide-react'
import {
  Compass,
  TrendingUp,
  Settings,
  Users,
} from 'lucide-react'

export interface Service {
  slug: string
  title: string
  summary: string
  icon: LucideIcon
  overview: string
  deliverables: string[]
  idealFor: string
  format: string
}

export const services: Service[] = [
  {
    slug: 'strategic-advisory',
    title: 'Strategic Advisory',
    summary:
      'Clarify where the business is going and what to say no to along the way.',
    icon: Compass,
    overview:
      'We work directly with founders and leadership teams to pressure-test the strategy, size the real opportunity, and turn ambition into a plan the whole company can execute against.',
    deliverables: [
      'Market and competitive position assessment',
      '12–18 month strategic roadmap',
      'Quarterly OKR framework tied to the roadmap',
      'Board- and investor-ready narrative',
    ],
    idealFor: 'Founder-led businesses past product-market fit, before their next raise or scale phase.',
    format: 'Engagement-based, typically 6–10 weeks',
  },
  {
    slug: 'growth-go-to-market',
    title: 'Growth & Go-to-Market',
    summary:
      'Build the acquisition and retention engine that gets you to the next stage.',
    icon: TrendingUp,
    overview:
      'From positioning to pricing to channel strategy, we design and pressure-test the go-to-market motion, then help your team run it — with the metrics to know when it is working.',
    deliverables: [
      'Positioning and messaging framework',
      'Channel strategy and pricing model',
      'Growth metrics dashboard and reporting cadence',
      'Hands-on support through first two quarters of execution',
    ],
    idealFor: 'Teams with a working product that need a repeatable path to revenue.',
    format: 'Retainer, minimum 3 months',
  },
  {
    slug: 'operations-systems',
    title: 'Operations & Systems',
    summary:
      'Replace ad hoc process with the operating rhythm a growing team needs.',
    icon: Settings,
    overview:
      'We audit how the business actually runs today, then design the systems, tooling, and reporting that let you scale headcount and revenue without scaling chaos.',
    deliverables: [
      'Operational audit and process map',
      'Tooling and systems recommendations',
      'Documented SOPs for core workflows',
      'Management reporting and KPI structure',
    ],
    idealFor: 'Businesses of 15–150 people feeling the strain of outgrown processes.',
    format: 'Engagement-based, typically 4–8 weeks',
  },
  {
    slug: 'fractional-leadership',
    title: 'Fractional Leadership',
    summary:
      'Senior operating expertise embedded in the business, without a full-time hire.',
    icon: Users,
    overview:
      'An Aventera partner sits inside your leadership team on a part-time basis — running point on strategy, operations, or growth until you are ready to hire permanently, or indefinitely as an extension of the team.',
    deliverables: [
      'Weekly leadership team involvement',
      'Direct ownership of a functional area',
      'Hiring plan and handover documentation',
      'Ongoing advisory after transition',
    ],
    idealFor: 'Businesses that need senior leadership now but are not ready for a full-time executive.',
    format: 'Ongoing, 2–3 days per week',
  },
]

export function getServiceBySlug(slug: string | undefined) {
  return services.find((service) => service.slug === slug)
}
