import type { DashboardStyles } from '../dashboard.styles';

export interface StatCardProps {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  index: number;
  styles: DashboardStyles;
}
