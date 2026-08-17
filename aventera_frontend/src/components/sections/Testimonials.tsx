import { useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { testimonials } from '@/data/testimonials'

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null)

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector<HTMLElement>('[data-card]')
    const amount = (card?.offsetWidth ?? 360) + 24
    track.scrollBy({ left: amount * direction, behavior: 'smooth' })
  }

  return (
    <section id="testimonials" className="scroll-mt-24 border-t border-border py-24 md:py-32">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Testimonials"
            title="What clients say about shipping with Aventera"
          />

          <div className="flex shrink-0 gap-3">
            <button
              onClick={() => scrollByCard(-1)}
              aria-label="Previous testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-warm-grey transition-colors duration-150 hover:border-border-crimson hover:text-crimson"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              onClick={() => scrollByCard(1)}
              aria-label="Next testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-warm-grey transition-colors duration-150 hover:border-border-crimson hover:text-crimson"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              data-card
              className="flex w-[300px] shrink-0 snap-start flex-col rounded-lg border border-border bg-surface p-7 shadow-card sm:w-[360px]"
            >
              <p className="flex-1 text-lg leading-[1.6]">“{testimonial.quote}”</p>
              <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                {testimonial.photo ? (
                  <img
                    src={testimonial.photo}
                    alt={testimonial.name}
                    loading="lazy"
                    className="h-10 w-10 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-crimson-muted text-sm font-medium text-crimson">
                    {initials(testimonial.name)}
                  </span>
                )}
                <div>
                  <p className="text-sm font-medium">{testimonial.name}</p>
                  <p className="text-xs text-warm-grey">{testimonial.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
