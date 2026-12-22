import { useCallback, useEffect, useMemo, useState } from 'react'
import { flushSync } from 'react-dom'
import { ThemeContext } from './ThemeStore'
import { defaultThemeId, themes } from './themes'

const THEME_STORAGE_KEY = 'saagim-theme'

function applyThemeToDocument(theme) {
  if (!theme) return
  const root = document.documentElement
  root.setAttribute('data-theme', theme.id)

  if (theme.vars) {
    Object.entries(theme.vars).forEach(([token, value]) => {
      root.style.setProperty(token, value)
    })
  }
}

function setTransitionOrigin({ x, y }) {
  const { innerWidth, innerHeight } = window
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  const { style } = document.documentElement
  style.setProperty('--theme-transition-x', `${x}px`)
  style.setProperty('--theme-transition-y', `${y}px`)
  style.setProperty('--theme-transition-radius', `${radius}px`)
}

let latestTransition = null

export function ThemeProvider({ children }) {
  const [themeId, setThemeIdState] = useState(() => {
    const storedThemeId = typeof window !== 'undefined' ? window.localStorage.getItem(THEME_STORAGE_KEY) : null
    return themes.some((theme) => theme.id === storedThemeId) ? storedThemeId : defaultThemeId
  })

  const currentTheme = useMemo(
    () => themes.find((theme) => theme.id === themeId) ?? themes[0],
    [themeId],
  )

  useEffect(() => {
    applyThemeToDocument(currentTheme)
    window.localStorage.setItem(THEME_STORAGE_KEY, currentTheme.id)
  }, [currentTheme])

  const setThemeId = useCallback((nextThemeId, origin = { x: window.innerWidth / 2, y: 0 }) => {
    if (nextThemeId === themeId) {
      return
    }

    const nextTheme = themes.find((theme) => theme.id === nextThemeId) ?? themes[0]
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const canTransition = typeof document.startViewTransition === 'function' && !reduceMotion

    if (!canTransition) {
      applyThemeToDocument(nextTheme)
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme.id)
      setThemeIdState(nextThemeId)
      return
    }

    const root = document.documentElement
    setTransitionOrigin(origin)
    root.classList.add('theme-switching')

    const transition = document.startViewTransition(() => {
      applyThemeToDocument(nextTheme)
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme.id)
      flushSync(() => {
        setThemeIdState(nextThemeId)
      })
    })
    latestTransition = transition

    // Uma nova troca interrompe a anterior e rejeita o ready dela.
    transition.ready.catch(() => {})
    transition.finished.finally(() => {
      if (latestTransition === transition) root.classList.remove('theme-switching')
    })
  }, [themeId])

  const value = useMemo(
    () => ({
      themeId,
      themes,
      currentTheme,
      setThemeId,
    }),
    [themeId, currentTheme, setThemeId],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
