/**
 * App-wide color palettes for light and dark theme.
 * Use useTheme() to get the current palette in components.
 */

export type ColorPalette = {
  primary: string;
  secondary: string;
  background: string;
  backgroundDashboard: string;
  surface: string;
  chartGradientTo: string;
  progressTrack: string;
  text: string;
  textSecondary: string;
  border: string;
  shadow: string;
  error: string;
  success: string;
  warning: string;
  primaryRgba: (opacity?: number) => string;
  secondaryRgba: (opacity?: number) => string;
  textRgba: (opacity?: number) => string;
};

const primaryRgbaLight = (opacity = 1) => `rgba(0, 122, 255, ${opacity})`;
const secondaryRgbaLight = (opacity = 1) => `rgba(88, 86, 214, ${opacity})`;
const textRgbaLight = (opacity = 1) => `rgba(26, 26, 26, ${opacity})`;

const primaryRgbaDark = (opacity = 1) => `rgba(10, 132, 255, ${opacity})`;
const secondaryRgbaDark = (opacity = 1) => `rgba(94, 92, 230, ${opacity})`;
const textRgbaDark = (opacity = 1) => `rgba(255, 255, 255, ${opacity})`;

export const lightPalette: ColorPalette = {
  primary: '#007AFF',
  secondary: '#5856D6',
  background: '#f5f5f5',
  backgroundDashboard: '#f0f2f5',
  surface: '#ffffff',
  chartGradientTo: '#f8f9fa',
  progressTrack: '#e8eaed',
  text: '#1a1a1a',
  textSecondary: '#666666',
  border: '#e0e0e0',
  shadow: '#000000',
  error: '#FF3B30',
  success: '#34C759',
  warning: '#FF9500',
  primaryRgba: primaryRgbaLight,
  secondaryRgba: secondaryRgbaLight,
  textRgba: textRgbaLight,
};

export const darkPalette: ColorPalette = {
  primary: '#0A84FF',
  secondary: '#5E5CE6',
  background: '#1c1c1e',
  backgroundDashboard: '#000000',
  surface: '#2c2c2e',
  chartGradientTo: '#1c1c1e',
  progressTrack: '#3a3a3c',
  text: '#ffffff',
  textSecondary: '#ebebf5',
  border: '#38383a',
  shadow: '#000000',
  error: '#FF453A',
  success: '#32D74B',
  warning: '#FF9F0A',
  primaryRgba: primaryRgbaDark,
  secondaryRgba: secondaryRgbaDark,
  textRgba: textRgbaDark,
};

/** Default export for backwards compatibility (light palette). */
export const colors = lightPalette;
