import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Container } from './Container'
import { navItems } from '@/data/navigation'
import { services } from '@/data/services'
import { site } from '@/data/site'
import { useScrollToSection } from '@/hooks/useScrollToSection'

export default function Footer() {
  const scrollToSection = useScrollToSection()

  return (
    <footer className="border-t border-border bg-surface">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr] md:py-24">
        <div>
          <p className="font-heading text-xl">{site.name}</p>
          <p className="mt-4 max-w-[320px] text-warm-grey">{site.tagline}</p>
          <div className="mt-6 flex gap-4">
            <a
              href={site.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-warm-grey transition-colors duration-150 hover:text-gold"
            >
              LinkedIn
            </a>
            <a
              href={site.social.twitter}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-warm-grey transition-colors duration-150 hover:text-gold"
            >
              Twitter
            </a>
          </div>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.15em] text-gold">
            Navigate
          </p>
          <ul className="mt-5 space-y-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <button
                  onClick={() => scrollToSection(item.href)}
                  className="text-warm-grey transition-colors duration-150 hover:text-ivory"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.15em] text-gold">
            Services
          </p>
          <ul className="mt-5 space-y-3">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  to={`/services/${service.slug}`}
                  className="text-warm-grey transition-colors duration-150 hover:text-ivory"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container className="flex flex-col gap-4 border-t border-border py-8 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-warm-grey">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <a
          href={`mailto:${site.email}`}
          className="inline-flex items-center gap-1 text-sm text-ivory transition-colors duration-150 hover:text-gold"
        >
          {site.email}
          <ArrowUpRight size={14} />
        </a>
      </Container>
    </footer>
  )
}
