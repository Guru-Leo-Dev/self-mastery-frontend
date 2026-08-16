import { motion } from 'framer-motion'
import { Check, Sun, Moon } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { useThemeStore } from '@/store/themeStore'
import { THEMES, type ThemeMode, type ThemeName } from '@/types/theme'
import { cn } from '@/lib/utils'

export function AppearanceTab() {
  const themeName = useThemeStore((s) => s.themeName)
  const mode = useThemeStore((s) => s.mode)
  const setThemeName = useThemeStore((s) => s.setThemeName)
  const setMode = useThemeStore((s) => s.setMode)

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Mode</CardTitle>
          <CardDescription>Choose light or dark for whichever theme you pick below.</CardDescription>
        </CardHeader>
        <CardContent>
          <ModeToggle mode={mode} onChange={setMode} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Theme</CardTitle>
          <CardDescription>Pick the palette and typography that fits your mood.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {THEMES.map((theme) => (
              <ThemeCard
                key={theme.name}
                name={theme.name}
                label={theme.label}
                description={theme.description}
                swatch={theme.swatches[mode]}
                active={themeName === theme.name}
                onSelect={() => setThemeName(theme.name)}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function ModeToggle({ mode, onChange }: { mode: ThemeMode; onChange: (m: ThemeMode) => void }) {
  return (
    <div className="inline-flex rounded-md border border-border bg-surface p-1">
      <button
        type="button"
        onClick={() => onChange('light')}
        className={cn(
          'relative flex items-center gap-2 rounded-sm px-4 py-2 text-sm font-medium transition-colors',
          mode === 'light' ? 'text-background' : 'text-text-secondary hover:text-text'
        )}
      >
        {mode === 'light' && (
          <motion.div layoutId="mode-toggle" className="absolute inset-0 rounded-sm bg-gold" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
        )}
        <Sun className="relative z-10 h-4 w-4" />
        <span className="relative z-10">Light</span>
      </button>
      <button
        type="button"
        onClick={() => onChange('dark')}
        className={cn(
          'relative flex items-center gap-2 rounded-sm px-4 py-2 text-sm font-medium transition-colors',
          mode === 'dark' ? 'text-background' : 'text-text-secondary hover:text-text'
        )}
      >
        {mode === 'dark' && (
          <motion.div layoutId="mode-toggle" className="absolute inset-0 rounded-sm bg-gold" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
        )}
        <Moon className="relative z-10 h-4 w-4" />
        <span className="relative z-10">Dark</span>
      </button>
    </div>
  )
}

interface ThemeCardProps {
  name: ThemeName
  label: string
  description: string
  swatch: { background: string; surface: string; accent: string }
  active: boolean
  onSelect: () => void
}

function ThemeCard({ label, description, swatch, active, onSelect }: ThemeCardProps) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'flex flex-col gap-3 rounded-lg border p-4 text-left transition-colors',
        active ? 'border-gold bg-gold-muted' : 'border-border bg-surface hover:bg-surface-hover'
      )}
    >
      <div className="flex items-center justify-between">
        <div
          className="flex h-10 w-16 shrink-0 overflow-hidden rounded-md border border-border/50"
          style={{ background: swatch.background }}
        >
          <div className="h-full w-1/2" style={{ background: swatch.surface }} />
          <div className="h-full w-1/2" style={{ background: swatch.accent }} />
        </div>
        {active && (
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gold text-background">
            <Check className="h-3.5 w-3.5" />
          </div>
        )}
      </div>
      <div>
        <p className="font-heading text-sm font-semibold text-text">{label}</p>
        <p className="mt-0.5 text-xs text-text-secondary">{description}</p>
      </div>
    </motion.button>
  )
}
