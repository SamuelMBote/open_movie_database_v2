"use client"

import * as React from "react"
import { Laptop, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"

import ETheme from "@/enums/ETheme"
import ThemeIcon from "./theme_icon"


export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const themes: Array<ETheme> = [ETheme.DARK, ETheme.LIGHT, ETheme.SYSTEM]
  function toggleTheme() {
    const currentIndex = themes.findIndex(item => item === theme);

    const nextIndex = (currentIndex + 1) % themes.length;

    setTheme(themes[nextIndex]);
  }

  return (

    <Button title={`selected theme: ${theme}`} onClick={() => toggleTheme()} variant="outline" size="icon" className="rounded-full">
      <ThemeIcon theme={theme} />
    </Button>

  )

}
