import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { navItems } from '@/data/navigation'
import { useScrollToSection } from '@/hooks/useScrollToSection'

interface MobileNavProps {
  open: boolean
  onClose: () => void
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  const scrollToSection = useScrollToSection()

  const handleSelect = (href: string) => {
    onClose()
    // Let the panel close before the scroll/navigate kicks in.
    window.setTimeout(() => scrollToSection(href), 200)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-charcoal/95 backdrop-blur-md md:hidden"
        >
          <div className="flex h-20 items-center justify-between px-4">
            <ThemeToggle />
            <button
              className="text-ivory"
              onClick={onClose}
              aria-label="Close menu"
            >
              <X size={26} />
            </button>
          </div>

          <motion.nav
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start gap-8 px-8 pt-8"
          >
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleSelect(item.href)}
                className="font-heading text-3xl text-ivory transition-colors duration-150 hover:text-gold"
              >
                {item.label}
              </button>
            ))}

            <Button className="mt-4" onClick={() => handleSelect('#contact')}>
              Start a conversation
            </Button>
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}