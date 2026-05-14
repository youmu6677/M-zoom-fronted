import { defineStore } from 'pinia'
import { ref } from 'vue'

export type Theme = 'dark' | 'pink' | 'blue'

export interface ThemeConfig {
  name: string
  label: string
  icon: string
  colors: {
    primary: string
    primaryDark: string
    primaryLight: string
    secondary: string
    bg: string
    bgCard: string
    text: string
    textSecondary: string
    textMuted: string
    border: string
    accent: string
  }
}

const themeConfigs: Record<Theme, ThemeConfig> = {
  dark: {
    name: 'dark',
    label: '黑夜',
    icon: '🌙',
    colors: {
      primary: '#667eea',
      primaryDark: '#5a67d8',
      primaryLight: '#7c8cf8',
      secondary: '#764ba2',
      bg: '#0a0a14',
      bgCard: 'rgba(255, 255, 255, 0.05)',
      text: '#ffffff',
      textSecondary: 'rgba(255, 255, 255, 0.7)',
      textMuted: 'rgba(255, 255, 255, 0.5)',
      border: 'rgba(255, 255, 255, 0.1)',
      accent: '#667eea'
    }
  },
  pink: {
    name: 'pink',
    label: '粉色',
    icon: '🌸',
    colors: {
      primary: '#ec4899',
      primaryDark: '#db2777',
      primaryLight: '#f472b6',
      secondary: '#f43f5e',
      bg: '#1a0a14',
      bgCard: 'rgba(255, 255, 255, 0.05)',
      text: '#ffffff',
      textSecondary: 'rgba(255, 255, 255, 0.7)',
      textMuted: 'rgba(255, 255, 255, 0.5)',
      border: 'rgba(255, 255, 255, 0.1)',
      accent: '#ec4899'
    }
  },
  blue: {
    name: 'blue',
    label: '蓝色',
    icon: '💙',
    colors: {
      primary: '#3b82f6',
      primaryDark: '#2563eb',
      primaryLight: '#60a5fa',
      secondary: '#06b6d4',
      bg: '#0a0f1a',
      bgCard: 'rgba(255, 255, 255, 0.05)',
      text: '#ffffff',
      textSecondary: 'rgba(255, 255, 255, 0.7)',
      textMuted: 'rgba(255, 255, 255, 0.5)',
      border: 'rgba(255, 255, 255, 0.1)',
      accent: '#3b82f6'
    }
  }
}

export const useThemeStore = defineStore('theme', () => {
  const savedTheme = localStorage.getItem('theme') as Theme | null
  const current = ref<Theme>(savedTheme || 'dark')
  const isDropdownOpen = ref(false)

  function setTheme(theme: Theme) {
    current.value = theme
    localStorage.setItem('theme', theme)
    applyTheme(theme)
  }

  function applyTheme(theme: Theme) {
    const config = themeConfigs[theme]
    const root = document.documentElement

    root.style.setProperty('--color-primary', config.colors.primary)
    root.style.setProperty('--color-primary-dark', config.colors.primaryDark)
    root.style.setProperty('--color-primary-light', config.colors.primaryLight)
    root.style.setProperty('--color-secondary', config.colors.secondary)
    root.style.setProperty('--bg-main', config.colors.bg)
    root.style.setProperty('--bg-card', config.colors.bgCard)
    root.style.setProperty('--text-primary', config.colors.text)
    root.style.setProperty('--text-secondary', config.colors.textSecondary)
    root.style.setProperty('--text-muted', config.colors.textMuted)
    root.style.setProperty('--border-color', config.colors.border)
    root.style.setProperty('--accent-color', config.colors.accent)

    // Update body background
    document.body.style.backgroundColor = config.colors.bg

    // Update gradient buttons
    updateGradientStyles(config.colors.primary, config.colors.secondary)
  }

  function updateGradientStyles(primary: string, secondary: string) {
    const styleId = 'theme-dynamic-styles'
    let styleEl = document.getElementById(styleId)

    if (!styleEl) {
      styleEl = document.createElement('style')
      styleEl.id = styleId
      document.head.appendChild(styleEl)
    }

    styleEl.textContent = `
      .gradient-primary {
        background: linear-gradient(135deg, ${primary} 0%, ${secondary} 100%) !important;
      }
      .gradient-text {
        background: linear-gradient(135deg, ${primary} 0%, ${secondary} 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
      .gradient-border {
        border-color: ${primary} !important;
      }
      .gradient-active {
        color: ${primary} !important;
        background: ${primary}15 !important;
      }
    `
  }

  function toggleDropdown() {
    isDropdownOpen.value = !isDropdownOpen.value
  }

  function closeDropdown() {
    isDropdownOpen.value = false
  }

  function getThemeConfig(theme: Theme): ThemeConfig {
    return themeConfigs[theme]
  }

  // Initialize theme on store creation
  applyTheme(current.value)

  return {
    current,
    isDropdownOpen,
    setTheme,
    toggleDropdown,
    closeDropdown,
    getThemeConfig
  }
})
