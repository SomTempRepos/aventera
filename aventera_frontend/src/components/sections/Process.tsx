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
          title="An engagement built for accountability, not billable hours"
          description="Every engagement runs through the same four stages — designed so progress is visible from week one and the work is built to outlast us."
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
