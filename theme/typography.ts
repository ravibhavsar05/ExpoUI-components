import { TextStyle } from 'react-native';
import { scaleFont } from './fontScale';

export const typography = {
  h1: {
    fontSize: scaleFont(32),
    fontWeight: '700',
    lineHeight: scaleFont(40),
  } as TextStyle,
  h2: {
    fontSize: scaleFont(24),
    fontWeight: '700',
    lineHeight: scaleFont(32),
  } as TextStyle,
  h3: {
    fontSize: scaleFont(20),
    fontWeight: '600',
    lineHeight: scaleFont(28),
  } as TextStyle,
  body: {
    fontSize: scaleFont(16),
    fontWeight: '400',
    lineHeight: scaleFont(24),
  } as TextStyle,
  caption: {
    fontSize: scaleFont(14),
    fontWeight: '400',
    lineHeight: scaleFont(20),
  } as TextStyle,
  label: {
    fontSize: scaleFont(12),
    fontWeight: '600',
    lineHeight: scaleFont(16),
  } as TextStyle,
};
