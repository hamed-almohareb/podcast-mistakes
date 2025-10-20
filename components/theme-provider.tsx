'use client'

import * as React from 'react'
import {
  ThemeProvider as NextThemesProvider,
  type ThemeProviderProps,
} from 'next-themes'

/**
 * A theme provider component that wraps the application and provides theme context.
 * It uses the `next-themes` library to manage themes.
 * @param {ThemeProviderProps} props - The props for the theme provider.
 * @returns {React.ReactElement} The theme provider component.
 */
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
