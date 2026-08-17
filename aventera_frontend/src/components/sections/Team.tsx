import { motion } from 'motion/react'
import { Container } from '@/components/layout/Container'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { team } from '@/data/team'

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function Team() {
  return (
    <section id="team" className="scroll-mt-24 border-t border-border py-24 md:py-32">
      <Container>
        <SectionHeader
          eyebrow="Team"
          title="A bench deep enough for any style of channel"
          description="Dedicated editors across every major format, plus the platform managers who get each delivery published everywhere it needs to be."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-lg border border-border bg-surface p-7"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-crimson-muted text-sm font-medium text-crimson">
                  {initials(member.name)}
                </span>
                <div>
                  <p className="font-medium">{member.name}</p>
                  <p className="text-xs uppercase tracking-[0.1em] text-crimson">
                    {member.roleGroup}
                  </p>
                </div>
              </div>

              <h3 className="mt-5 text-lg font-medium">{member.role}</h3>
              <p className="mt-2 text-sm text-warm-grey">{member.bio}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {member.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border px-3 py-1 text-xs text-warm-grey"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
