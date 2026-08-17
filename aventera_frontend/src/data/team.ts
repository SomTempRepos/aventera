export type RoleGroup = 'Editor' | 'Platform Manager'

export interface TeamMember {
  name: string
  role: string
  roleGroup: RoleGroup
  skills: string[]
  bio: string
}

// Generic placeholder roster — swap in real names, roles, and photos once available.
export const team: TeamMember[] = [
  {
    name: 'Priya Shah',
    role: 'Senior Long-Form & Podcast Editor',
    roleGroup: 'Editor',
    skills: ['Premiere Pro', 'Podcast Multicam', 'Story Structure'],
    bio: 'Cuts weekly long-form and interview podcasts, with an ear for pacing that keeps episodes from dragging.',
  },
  {
    name: 'Marcus Webb',
    role: 'Shorts & Clipping Editor',
    roleGroup: 'Editor',
    skills: ['CapCut', 'Caption Design', 'Hook Writing'],
    bio: 'Turns long recordings into vertical clips, specializing in the first three seconds that stop a scroll.',
  },
  {
    name: 'Elena Cho',
    role: 'Motion Graphics Editor',
    roleGroup: 'Editor',
    skills: ['After Effects', 'Motion Design', 'VFX Compositing'],
    bio: 'Builds animated titles, lower-thirds, and transitions that give a channel a consistent visual signature.',
  },
  {
    name: 'Sam Okafor',
    role: 'Color & Sound Editor',
    roleGroup: 'Editor',
    skills: ['DaVinci Resolve', 'Color Grading', 'Audio Mastering'],
    bio: 'Handles the finishing pass — grading, mixing, and noise cleanup — on every channel before delivery.',
  },
  {
    name: 'Nina Bergström',
    role: 'Platform & Distribution Manager',
    roleGroup: 'Platform Manager',
    skills: ['Cross-Platform Scheduling', 'Metadata & SEO', 'Analytics Reporting'],
    bio: 'Formats and schedules every delivery across YouTube, Instagram, Facebook, TikTok, and LinkedIn.',
  },
  {
    name: 'Andre Costa',
    role: 'Channel Growth Manager',
    roleGroup: 'Platform Manager',
    skills: ['Thumbnail Design', 'Community Management', 'Trend Research'],
    bio: 'Designs thumbnails and keeps an eye on what is working across each channel, platform by platform.',
  },
]
