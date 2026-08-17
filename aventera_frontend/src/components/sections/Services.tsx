import { Container } from '@/components/layout/Container'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ServiceCard } from '@/components/ui/ServiceCard'
import { services } from '@/data/services'

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-24 md:py-32">
      <Container>
        <SectionHeader
          eyebrow="Services"
          title="Considered support, wherever the business needs it most"
          description="Four practice areas, one team. Engage on a single area or lean on Aventera as an extension of leadership across all of them."
          align="center"
          className="mx-auto"
        />

        <div className="mt-16 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <ServiceCard key={service.slug} service={service} index={index} />
          ))}
        </div>
      </Container>
    </section>
  )
}
