import { Container } from '@/components/layout/Container'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ProcessStep } from '@/components/ui/ProcessStep'
import { processSteps } from '@/data/process'

export function Process() {
  return (
    <section id="process" className="scroll-mt-24 border-t border-border py-24 md:py-32">
      <Container className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
        <SectionHeader
          eyebrow="Process"
          title="A workflow built for consistency, not one-off edits"
          description="Every channel runs through the same five stages — designed so a video's status is never a mystery, and delivery lands on schedule every time."
        />

        <div>
          {processSteps.map((step, index) => (
            <ProcessStep
              key={step.number}
              step={step}
              index={index}
              isLast={index === processSteps.length - 1}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
