export interface NavItem {
  label: string
  href: string
}

// Hash-style anchors into HomePage sections. useScrollToSection resolves
// these correctly whether the visitor is already on "/" or navigating
// in from a service detail page.
export const navItems: NavItem[] = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]
