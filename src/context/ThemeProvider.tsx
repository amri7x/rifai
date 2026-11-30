import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"

type ThemePreference = "system" | "light" | "dark"
type ResolvedTheme = "light" | "dark"

type ThemeContextValue = {
  theme: ThemePreference
  resolvedTheme: ResolvedTheme
  setThemePreference: (theme: ThemePreference) => void
}

const STORAGE_KEY = "portfolio-theme"

const ThemeContext = createContext<ThemeContextValue | undefined>(
  undefined
)

// Read manual preference from localStorage
const getInitialTheme = (): ThemePreference => {
  try {
    const savedTheme = localStorage.getItem(STORAGE_KEY)

    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme
    }
  } catch {
    // Continue with system preference
  }

  return "system"
}

// Read OS preference
const getSystemTheme = (): ResolvedTheme => {
  if (typeof window === "undefined") return "light"

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light"
}

export const ThemeProvider = ({
  children,
}: {
  children: ReactNode
}) => {
  const [theme, setTheme] = useState<ThemePreference>(
    getInitialTheme
  )

  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(
    getSystemTheme
  )

  // Resolve the effective theme
  const resolvedTheme =
    theme === "system" ? systemTheme : theme

  // Apply theme to HTML root
  useEffect(() => {
    const root = document.documentElement

    if (theme === "system") {
      root.removeAttribute("data-theme")
    } else {
      root.dataset.theme = theme
    }
  }, [theme])

  // Listen to OS preference changes only in System mode
  useEffect(() => {
    if (theme !== "system") return

    const mediaQuery = window.matchMedia(
      "(prefers-color-scheme: dark)"
    )

    const handleChange = (event: MediaQueryListEvent) => {
      setSystemTheme(event.matches ? "dark" : "light")
    }

    setSystemTheme(mediaQuery.matches ? "dark" : "light")

    mediaQuery.addEventListener("change", handleChange)

    return () => {
      mediaQuery.removeEventListener("change", handleChange)
    }
  }, [theme])

  // Update preference and persistence
  const setThemePreference = (nextTheme: ThemePreference) => {
    setTheme(nextTheme)

    try {
      if (nextTheme === "system") {
        localStorage.removeItem(STORAGE_KEY)
      } else {
        localStorage.setItem(STORAGE_KEY, nextTheme)
      }
    } catch {
      // Theme still works during the current session
    }
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        resolvedTheme,
        setThemePreference,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

// Custom hook
export const useTheme = () => {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error(
      "useTheme must be used inside ThemeProvider"
    )
  }

  return context
}
