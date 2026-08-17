import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button, buttonVariants } from '@/components/ui/Button'
import { ServiceMedia } from '@/components/ui/ServiceMedia'
import { getServiceBySlug, services } from '@/data/services'
import { site } from '@/data/site'

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>()
  const service = getServiceBySlug(slug)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [slug])

  if (!service) {
    return <Navigate to="/404" replace />
  }

  const Icon = service.icon
  const otherServices = services.filter((s) => s.slug !== service.slug)

  return (
    <>
      <section className="pt-40 pb-20 md:pt-48 md:pb-24">
        <Container>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-warm-grey transition-colors duration-150 hover:text-ivory"
          >
            <ArrowLeft size={14} />
            All services
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex items-start gap-5"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border border-border-crimson bg-crimson-muted text-crimson">
              <Icon size={26} strokeWidth={1.75} />
            </span>
            <div>
              <h1 className="text-[36px] font-medium leading-[1.15] md:text-[52px]">
                {service.title}
              </h1>
              <p className="mt-4 max-w-[600px] text-lg text-warm-grey">
                {service.summary}
              </p>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Only renders once a video or photo is set on the service —
          see the `media` field in src/data/services.ts */}
      {service.media && (
        <section className="border-t border-border">
          <Container className="py-12 md:py-16">
            <div className="aspect-video w-full overflow-hidden rounded-lg border border-border bg-surface-2 shadow-card">
              <ServiceMedia service={service} />
            </div>
          </Container>
        </section>
      )}

      <section className="border-t border-border py-20">
        <Container className="grid gap-12 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-2xl font-medium">Overview</h2>
            <p className="mt-4 text-warm-grey">{service.overview}</p>

            <h2 className="mt-12 text-2xl font-medium">What's included</h2>
            <ul className="mt-5 space-y-4">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check size={18} className="mt-0.5 shrink-0 text-crimson" />
                  <span className="text-warm-grey">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="h-fit rounded-lg border border-border bg-surface p-8">
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-crimson">
              Ideal for
            </p>
            <p className="mt-3 text-warm-grey">{service.idealFor}</p>

            <p className="mt-6 text-xs font-medium uppercase tracking-[0.15em] text-crimson">
              Format
            </p>
            <p className="mt-3 text-warm-grey">{service.format}</p>

            <Button href={`mailto:${site.email}?subject=${encodeURIComponent(service.title)}`} className="mt-8 w-full">
              Discuss this service
              <ArrowRight size={16} />
            </Button>
          </aside>
        </Container>
      </section>

      <section className="border-t border-border py-20">
        <Container>
          <h2 className="text-2xl font-medium">Other services</h2>
          <div className="mt-8 flex flex-wrap gap-4">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className={buttonVariants({ variant: 'outline' })}
              >
                {s.title}
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
