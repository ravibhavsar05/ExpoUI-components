import { Dimensions, PixelRatio } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

/** Reference dimensions (e.g. iPhone 375x812). Layout scales relative to these. */
const REFERENCE_WIDTH = 375;
const REFERENCE_HEIGHT = 812;

/** Clamp scale factors so layout doesn't break on very small or very large devices. */
const MIN_SCALE = 0.85;
const MAX_SCALE = 1.4;

const widthScale = Math.min(Math.max(SCREEN_WIDTH / REFERENCE_WIDTH, MIN_SCALE), MAX_SCALE);
const heightScale = Math.min(Math.max(SCREEN_HEIGHT / REFERENCE_HEIGHT, MIN_SCALE), MAX_SCALE);

/**
 * Scale horizontal dimensions (widths, padding horizontal, margins, gaps).
 * Use for layout that should grow with screen width.
 */
export function scaleHorizontal(size: number): number {
  return Math.round(PixelRatio.roundToNearestPixel(size * widthScale));
}

/**
 * Scale vertical dimensions (heights, padding vertical, margin top/bottom).
 * Use for layout that should grow with screen height.
 */
export function scaleVertical(size: number): number {
  return Math.round(PixelRatio.roundToNearestPixel(size * heightScale));
}

/**
 * Moderate scale for general spacing (padding, margins, gaps, border radius).
 * Scales less aggressively than width/height so UI doesn't feel oversized on tablets.
 * @param factor 0 = no scale, 1 = full scale. Default 0.5.
 */
export function scale(size: number, factor = 0.5): number {
  const moderateScale = 1 + (widthScale - 1) * factor;
  const scaled = size * Math.min(Math.max(moderateScale, MIN_SCALE), MAX_SCALE);
  return Math.round(PixelRatio.roundToNearestPixel(scaled));
}

/** Current screen width (for dynamic layout e.g. chart width). */
export function getScreenWidth(): number {
  return SCREEN_WIDTH;
}

/** Current screen height. */
export function getScreenHeight(): number {
  return SCREEN_HEIGHT;
}

/** Reference width for ratio calculations. */
export const referenceWidth = REFERENCE_WIDTH;

/** Reference height for ratio calculations. */
export const referenceHeight = REFERENCE_HEIGHT;
