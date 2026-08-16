import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ThemeMode, ThemeName } from '@/types/theme'

interface ThemeState {
  themeName: ThemeName
  mode: ThemeMode
  setThemeName: (name: ThemeName) => void
  setMode: (mode: ThemeMode) => void
  toggleMode: () => void
}

function applyToDom(themeName: ThemeName, mode: ThemeMode) {
  const root = document.documentElement
  root.setAttribute('data-theme', themeName)
  root.setAttribute('data-mode', mode)
  root.style.colorScheme = mode
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      themeName: 'gold',
      mode: 'dark',

      setThemeName: (name) => {
        set({ themeName: name })
        applyToDom(name, get().mode)
      },

      setMode: (mode) => {
        set({ mode })
        applyToDom(get().themeName, mode)
      },

      toggleMode: () => {
        const next = get().mode === 'dark' ? 'light' : 'dark'
        set({ mode: next })
        applyToDom(get().themeName, next)
      },
    }),
    {
      name: 'self-mastery-theme',
      onRehydrateStorage: () => (state) => {
        if (state) applyToDom(state.themeName, state.mode)
      },
    }
  )
)
