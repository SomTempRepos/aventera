export interface ProcessStepData {
  number: string
  title: string
  description: string
}

export const processSteps: ProcessStepData[] = [
  {
    number: '01',
    title: 'Onboard',
    description:
      'A style guide built from your existing content — pacing, tone, brand kit, and the platforms you publish to — so edits sound like you from the first delivery.',
  },
  {
    number: '02',
    title: 'Ingest',
    description:
      'Send raw footage or recordings through a shared drive. A dedicated editor is assigned to your channel, not a rotating pool.',
  },
  {
    number: '03',
    title: 'Edit & Design',
    description:
      'Long-form cut, short-form clips, motion graphics, color, and sound — however much of the stack you need, handled in one pass.',
  },
  {
    number: '04',
    title: 'Review',
    description:
      'A review link with timestamped notes. Revisions turn around fast, with no scope creep or surprise fees.',
  },
  {
    number: '05',
    title: 'Publish',
    description:
      'Formatted per platform, scheduled, and published across YouTube, Instagram, Facebook, TikTok, and LinkedIn — so nothing sits finished on a hard drive.',
  },
]
