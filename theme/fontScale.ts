import { Dimensions, PixelRatio } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

/** Reference width (e.g. iPhone 375pt). Fonts scale relative to this. */
const REFERENCE_WIDTH = 375;

/** Min/max scale factor so fonts stay readable on very small or very large devices. */
const MIN_SCALE = 0.85;
const MAX_SCALE = 1.35;

/**
 * Scale factor based on screen width. Grows with device width but clamped.
 */
function getScaleFactor(): number {
  const scale = SCREEN_WIDTH / REFERENCE_WIDTH;
  return Math.min(Math.max(scale, MIN_SCALE), MAX_SCALE);
}

const scaleFactor = getScaleFactor();

/**
 * Returns a font size scaled for the current device width.
 * Use for all font sizes so text resizes appropriately across phones and tablets.
 */
export function scaleFont(size: number): number {
  const scaled = size * scaleFactor;
  return Math.round(PixelRatio.roundToNearestPixel(scaled));
}
