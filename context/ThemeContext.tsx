import React, { createContext, useContext } from 'react';
import type { ColorPalette } from '@/theme/colors';
import { darkPalette, lightPalette } from '@/theme/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';

type ColorScheme = 'light' | 'dark';

type ThemeContextValue = {
  colors: ColorPalette;
  colorScheme: ColorScheme;
};

const ThemeContext = createContext<ThemeContextValue>({
  colors: lightPalette,
  colorScheme: 'light',
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? darkPalette : lightPalette;

  return (
    <ThemeContext.Provider value={{ colors, colorScheme: colorScheme ?? 'light' }}>
      {children}
    </ThemeContext.Provider>
  );
}

/** App theme provider (use this name when both nav and app theme are used). */
export const AppThemeProvider = ThemeProvider;

export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext);
  if (!value) {
    return { colors: lightPalette, colorScheme: 'light' };
  }
  return value;
}
