import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowRight, Check } from 'lucide-react'
import { Container } from './Container'
import { navItems } from '@/data/navigation'
import { services } from '@/data/services'
import { site } from '@/data/site'
import { useScrollToSection } from '@/hooks/useScrollToSection'

function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <p className="mt-5 flex items-center gap-2 text-sm text-crimson">
        <Check size={16} />
        You're on the list.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5">
      <div className="flex items-center rounded-md border border-border bg-charcoal pl-4 transition-colors duration-150 focus-within:border-border-crimson">
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter email address"
          aria-label="Email address"
          className="h-11 w-full bg-transparent text-sm text-ivory placeholder:text-warm-grey focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Subscribe"
          className="flex h-11 w-11 shrink-0 items-center justify-center text-crimson transition-colors duration-150 hover:text-ivory"
        >
          <ArrowRight size={18} />
        </button>
      </div>
    </form>
  )
}

export default function Footer() {
  const scrollToSection = useScrollToSection()

  return (
    <footer className="border-t border-border bg-surface">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.1fr_0.8fr_0.8fr_1.1fr] md:py-24">
        <div>
          <p className="font-heading text-xl">{site.name}</p>
          <p className="mt-4 max-w-[320px] text-warm-grey">{site.tagline}</p>
          <div className="mt-6 flex gap-4">
            <a
              href={site.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-warm-grey transition-colors duration-150 hover:text-crimson"
            >
              LinkedIn
            </a>
            <a
              href={site.social.twitter}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-warm-grey transition-colors duration-150 hover:text-crimson"
            >
              Twitter
            </a>
          </div>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.15em] text-crimson">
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
          <p className="text-xs font-medium uppercase tracking-[0.15em] text-crimson">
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

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.15em] text-crimson">
            Stay sharp
          </p>
          <p className="mt-5 max-w-[280px] text-sm text-warm-grey">
            Tips on editing, publishing, and growing across platforms. One email, occasionally.
          </p>
          <NewsletterForm />
        </div>
      </Container>

      <Container className="flex flex-col gap-4 border-t border-border py-8 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-warm-grey">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <a
          href={`mailto:${site.email}`}
          className="inline-flex items-center gap-1 text-sm text-ivory transition-colors duration-150 hover:text-crimson"
        >
          {site.email}
          <ArrowUpRight size={14} />
        </a>
      </Container>
    </footer>
  )
}
