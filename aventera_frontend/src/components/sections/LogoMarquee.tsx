import { Container } from '@/components/layout/Container'
import { clients } from '@/data/clients'

export function LogoMarquee() {
  // Rendered twice back-to-back so the loop has no visible seam.
  const track = [...clients, ...clients]

  return (
    <section className="border-t border-border py-14 md:py-16">
      <Container>
        <p className="text-center text-xs font-medium uppercase tracking-[0.15em] text-warm-grey">
          Trusted by founders and funds
        </p>
      </Container>

      <div className="marquee-mask mt-8 overflow-hidden">
        <div className="marquee-track flex w-max items-center gap-16">
          {track.map((client, index) => (
            <span
              key={`${client.name}-${index}`}
              className="flex shrink-0 items-center opacity-70 transition-opacity duration-150 hover:opacity-100"
            >
              {client.logo ? (
                <img
                  src={client.logo}
                  alt={client.name}
                  loading="lazy"
                  className="h-7 w-auto object-contain grayscale"
                />
              ) : (
                <span className="font-heading text-xl text-warm-grey">{client.name}</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
