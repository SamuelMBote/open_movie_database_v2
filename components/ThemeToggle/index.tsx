"use client"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"

import ETheme from "@/enums/ETheme"
import ThemeIcon from "./theme_icon"
import { useEffect, useState } from "react"


export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    function mountSwitcher() {
      setMounted(true)
    }
    mountSwitcher()
  }, [])

  const themes: Array<ETheme> = [ETheme.DARK, ETheme.LIGHT, ETheme.SYSTEM]
  function toggleTheme() {
    const currentIndex = themes.indexOf(theme as ETheme)

    const nextIndex =
      currentIndex === -1
        ? 0
        : (currentIndex + 1) % themes.length

    setTheme(themes[nextIndex])
  }

  if (!mounted) return null

  return (

    <Button onClick={() => toggleTheme()} variant="outline" size="icon" className="rounded-full bg-ocean-400 hover:bg-ocean-300  text-gold-200 hover:text-gold-200 dark:bg-gold-200 dark:hover:bg-gold-100 dark:text-ocean-400 ">
      <ThemeIcon theme={theme} />
    </Button>

  )

}
