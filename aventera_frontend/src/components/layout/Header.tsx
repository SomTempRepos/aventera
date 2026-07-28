import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { Container } from './Container'
import { MobileNav } from './MobileNav'
import { Button } from '@/components/ui/Button'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { navItems } from '@/data/navigation'
import { site } from '@/data/site'
import { useScrolled } from '@/hooks/useScrolled'
import { useScrollToSection } from '@/hooks/useScrollToSection'
import { cn } from '@/lib/utils'

export default function Header() {
  const scrolled = useScrolled()
  const scrollToSection = useScrollToSection()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-250',
        scrolled
          ? 'border-b border-border bg-charcoal/90 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      )}
    >
      <Container className="flex h-20 items-center justify-between">
        <Link to="/" className="font-heading text-xl tracking-wide">
          {site.name}
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => scrollToSection(item.href)}
              className="font-body text-sm text-warm-grey transition-colors duration-150 hover:text-ivory"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <Button size="sm" onClick={() => scrollToSection('#contact')}>
            Start a conversation
          </Button>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            className="text-ivory"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={26} />
          </button>
        </div>
      </Container>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  )
}