export interface ProcessStepData {
  number: string
  title: string
  description: string
}

export const processSteps: ProcessStepData[] = [
  {
    number: '01',
    title: 'Diagnose',
    description:
      'A structured review of the business — market position, operations, and numbers — to find where growth is actually being held back.',
  },
  {
    number: '02',
    title: 'Define',
    description:
      'We turn the diagnosis into a specific, sequenced plan with clear owners, milestones, and the metrics that will tell us it is working.',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'Hands-on execution alongside your team — not a slide deck handed over at the end, but a partner in the room while it gets built.',
  },
  {
    number: '04',
    title: 'Hand Off',
    description:
      'Systems, documentation, and a trained team so the work holds after the engagement ends. We measure ourselves on what outlasts us.',
  },
]
