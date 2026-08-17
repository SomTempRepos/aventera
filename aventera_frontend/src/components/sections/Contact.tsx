import { motion } from 'motion/react'
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { site } from '@/data/site'

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-border py-24 md:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-xl border border-border-crimson bg-surface px-8 py-16 text-center shadow-card md:px-16 md:py-24"
        >
          <h2 className="mx-auto max-w-[640px] text-[34px] font-medium leading-[1.2] md:text-[46px]">
            Let's talk about your channel.
          </h2>
          <p className="mx-auto mt-5 max-w-[480px] text-warm-grey">
            Tell us what platforms you're on and what a normal week of
            content looks like — we'll tell you honestly how Aventera can
            help.
          </p>

          <div className="mt-10 flex justify-center">
            <Button href={`mailto:${site.email}?subject=Let's talk`} size="lg">
              Start a project
              <ArrowRight size={18} />
            </Button>
          </div>

          <div className="mt-12 flex flex-col items-center gap-4 border-t border-border pt-8 text-sm text-warm-grey sm:flex-row sm:justify-center sm:gap-10">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 transition-colors duration-150 hover:text-ivory"
            >
              <Mail size={16} />
              {site.email}
            </a>
            <a
              href={`tel:${site.phone.replace(/[^\d+]/g, '')}`}
              className="inline-flex items-center gap-2 transition-colors duration-150 hover:text-ivory"
            >
              <Phone size={16} />
              {site.phone}
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} />
              {site.location}
            </span>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
