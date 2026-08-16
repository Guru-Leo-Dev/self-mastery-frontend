import {
  LayoutDashboard,
  ScrollText,
  Sunrise,
  BookOpen,
  Sparkles,
  Repeat,
  Target,
  GitBranch,
  Gem,
  History,
  BarChart3,
} from 'lucide-react'

export interface NavItem {
  label: string
  to: string
  icon: typeof LayoutDashboard
}

export const navItems: NavItem[] = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Constitution', to: '/constitution', icon: ScrollText },
  { label: 'Daily Reflection', to: '/reflections', icon: Sunrise },
  { label: 'Journal', to: '/journal', icon: BookOpen },
  { label: 'Mirror Test', to: '/mirror-test', icon: Sparkles },
  { label: 'Habits', to: '/habits', icon: Repeat },
  { label: 'Mission', to: '/mission', icon: Target },
  { label: 'Decisions', to: '/decisions', icon: GitBranch },
  { label: 'Wisdom Vault', to: '/wisdom', icon: Gem },
  { label: 'Life Timeline', to: '/timeline', icon: History },
  { label: 'Analytics', to: '/analytics', icon: BarChart3 },
]
