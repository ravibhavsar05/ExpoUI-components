import type { DashboardStyles } from '../dashboard.styles';

export interface ProgressBarProps {
  label: string;
  value: number;
  index: number;
  styles: DashboardStyles;
}
