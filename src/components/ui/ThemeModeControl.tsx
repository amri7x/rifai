import { useTheme } from "../../context/ThemeProvider"

export const ThemeModeControl = () => {
  const { theme, setThemePreference } = useTheme()

  const handleChange = (value: string) => {
    if (
      value === "system" ||
      value === "light" ||
      value === "dark"
    ) {
      setThemePreference(value)
    }
  }

  return (
    <div className="inline-flex items-center gap-2">
      <label
        htmlFor="theme-mode"
        className="text-sm text-muted"
      >
        Theme
      </label>

      <select
        id="theme-mode"
        value={theme}
        onChange={(event) =>
          handleChange(event.currentTarget.value)
        }
        className="
          rounded-lg border border-border
          bg-surface px-3 py-2
          text-sm text-foreground
          transition-colors
          hover:bg-secondary-hover
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-focus-ring
        "
      >
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </div>
  )
}
