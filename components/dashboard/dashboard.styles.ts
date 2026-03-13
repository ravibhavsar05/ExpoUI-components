import type { ColorPalette } from '@/theme/colors';
import { scaleFont } from '@/theme/fontScale';
import {
    getScreenWidth,
    scale,
    scaleHorizontal,
    scaleVertical,
} from '@/theme/responsive';
import { StyleSheet } from 'react-native';

const SCREEN_WIDTH = getScreenWidth();
export const CARD_GAP = scale(12);
export const CHART_WIDTH = SCREEN_WIDTH - scaleHorizontal(48);

export function createDashboardStyles(colors: ColorPalette) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.backgroundDashboard,
    },
    content: {
      padding: scale(24),
      paddingTop: scale(16),
    },
    header: {
      marginBottom: scaleVertical(20),
    },
    title: {
      fontSize: scaleFont(28),
      fontWeight: '800',
      color: colors.text,
    },
    subtitle: {
      fontSize: scaleFont(14),
      color: colors.textSecondary,
      marginTop: scale(4),
    },
    statsRow: {
      flexDirection: 'row',
      gap: CARD_GAP,
      marginBottom: scaleVertical(20),
    },
    statCardWrapper: {
      flex: 1,
      minWidth: 0,
    },
    statLabel: {
      fontSize: scaleFont(12),
      color: colors.textSecondary,
      marginBottom: scale(4),
      textTransform: 'uppercase' as const,
      letterSpacing: 0.5,
    },
    statValue: {
      fontSize: scaleFont(22),
      fontWeight: '800',
      color: colors.text,
    },
    statChange: {
      fontSize: scaleFont(12),
      marginTop: scale(4),
    },
    positive: {
      color: colors.success,
    },
    negative: {
      color: colors.error,
    },
    section: {
      marginBottom: scaleVertical(20),
    },
    chartSection: {
      marginBottom: scaleVertical(20),
    },
    sectionTitle: {
      fontSize: scaleFont(18),
      fontWeight: '700',
      color: colors.text,
      marginBottom: scale(12),
    },
    lineChart: {
      borderRadius: scale(12),
    },
    progressChart: {
      borderRadius: scale(12),
      marginVertical: scale(12),
      marginBottom: scaleVertical(20),
    },
    progressChartWrapper: {
      paddingVertical: scaleVertical(20),
      paddingHorizontal: scale(12),
      alignItems: 'center',
      gap: scaleVertical(24),
    },
    progressRow: {
      marginBottom: scale(16),
    },
    progressHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: scale(6),
    },
    progressLabel: {
      fontSize: scaleFont(14),
      color: colors.text,
      fontWeight: '600',
    },
    progressPct: {
      fontSize: scaleFont(14),
      color: colors.textSecondary,
      fontWeight: '600',
    },
    progressTrack: {
      height: scaleVertical(8),
      backgroundColor: colors.progressTrack,
      borderRadius: scale(4),
      overflow: 'hidden',
      position: 'relative',
    },
    progressFill: {
      position: 'absolute',
      left: 0,
      top: 0,
      bottom: 0,
      width: '100%',
      backgroundColor: colors.primary,
      borderRadius: scale(4),
      transformOrigin: 'left',
    },
    quickActionsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: scale(12),
    },
    quickAction: {
      backgroundColor: colors.surface,
      paddingVertical: scaleVertical(16),
      paddingHorizontal: scaleHorizontal(20),
      borderRadius: scale(12),
      alignItems: 'center',
      minWidth: (SCREEN_WIDTH - scaleHorizontal(48) - scale(36)) / 2,
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: scale(8),
      elevation: 3,
    },
    quickActionIcon: {
      fontSize: scaleFont(24),
      marginBottom: scale(6),
    },
    quickActionLabel: {
      fontSize: scaleFont(13),
      fontWeight: '600',
      color: colors.text,
    },
    backButton: {
      alignSelf: 'center',
      paddingVertical: scaleVertical(12),
      paddingHorizontal: scaleHorizontal(20),
      marginTop: scaleVertical(24),
    },
    backButtonText: {
      fontSize: scaleFont(16),
      color: colors.primary,
      fontWeight: '600',
    },
  });
}

export type DashboardStyles = ReturnType<typeof createDashboardStyles>;
