import { Card } from '@/components/Card/Card';
import { useTheme } from '@/context/ThemeContext';
import { scale, scaleHorizontal, scaleVertical } from '@/theme/responsive';
import { useMemo } from 'react';
import { Text, View } from 'react-native';
import { LineChart, ProgressChart } from 'react-native-chart-kit';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import {
  progressData,
  quickActions,
  revenueLineData,
  stats,
} from './constants';
import { CHART_WIDTH, createDashboardStyles } from './dashboard.styles';
import { ProgressBar } from './ProgressBar';
import { QuickActionButton } from './QuickActionButton';
import { StatCard } from './StatCard';

export function DashboardContent() {
  const { colors } = useTheme();
  const styles = useMemo(() => createDashboardStyles(colors), [colors]);

  const chartConfig = useMemo(
    () => ({
      backgroundColor: colors.surface,
      backgroundGradientFrom: colors.surface,
      backgroundGradientTo: colors.chartGradientTo,
      decimalPlaces: 0,
      color: colors.primaryRgba,
      labelColor: colors.textRgba,
      style: { borderRadius: scale(16) },
      propsForDots: { r: '4' },
    }),
    [colors]
  );

  const lineData = useMemo(
    () => ({
      labels: revenueLineData.labels,
      datasets: [
        {
          data: revenueLineData.datasets[0].data,
          color: colors.primaryRgba,
          strokeWidth: 2,
        },
        {
          data: revenueLineData.datasets[1].data,
          color: colors.secondaryRgba,
          strokeWidth: 2,
        },
      ],
      legend: revenueLineData.legend,
    }),
    [colors]
  );

  const performanceChartData = useMemo(
    () => ({
      labels: progressData.labels,
      data: progressData.data,
      colors: [
        colors.primary,
        colors.secondary,
        colors.success,
        colors.warning,
      ],
    }),
    [colors]
  );

  return (
    <>
      <Animated.View entering={FadeInDown.duration(400)} style={styles.header}>
        <Text style={styles.title}>Analytics</Text>
        <Text style={styles.subtitle}>Overview of your key metrics</Text>
      </Animated.View>

      <View style={styles.statsRow}>
        {stats.map((s, i) => (
          <StatCard
            key={s.key}
            label={s.label}
            value={s.value}
            change={s.change}
            positive={s.positive}
            index={i}
            styles={styles}
          />
        ))}
      </View>

      <Animated.View entering={FadeInUp.delay(200).springify()} style={styles.chartSection}>
        <Text style={styles.sectionTitle}>Revenue trend</Text>
        <Card padding="md" elevated>
          <LineChart
            data={lineData}
            width={CHART_WIDTH - scaleHorizontal(32)}
            height={scaleVertical(200)}
            chartConfig={chartConfig}
            bezier
            style={styles.lineChart}
            withInnerLines={false}
            withOuterLines={true}
            fromZero
          />
        </Card>
      </Animated.View>

      <Animated.View entering={FadeInUp.delay(280).springify()} style={styles.section}>
        <Text style={styles.sectionTitle}>Goals progress</Text>
        <Card padding="md" elevated>
          {progressData.labels.map((label, i) => (
            <ProgressBar
              key={label}
              label={label}
              value={progressData.data[i]}
              index={i}
              styles={styles}
            />
          ))}
        </Card>
      </Animated.View>

      <Animated.View entering={FadeInUp.delay(320).springify()} style={styles.section}>
        <Text style={styles.sectionTitle}>Performance</Text>
        <Card padding="md" elevated>
          <View style={styles.progressChartWrapper}>
            <ProgressChart
              data={performanceChartData}
              width={CHART_WIDTH - scaleHorizontal(32)}
              height={scaleVertical(200)}
              chartConfig={chartConfig}
              style={styles.progressChart}
              hasLegend
              withCustomBarColorFromData
              strokeWidth={scale(12)}
              radius={scale(28)}
            />
          </View>
        </Card>
      </Animated.View>

      <Animated.View entering={FadeInUp.delay(360).springify()} style={styles.section}>
        <Text style={styles.sectionTitle}>Quick actions</Text>
        <View style={styles.quickActionsGrid}>
          {quickActions.map((action, i) => (
            <QuickActionButton
              key={action.id}
              label={action.label}
              icon={action.icon}
              index={i}
              styles={styles}
            />
          ))}
        </View>
      </Animated.View>
    </>
  );
}
