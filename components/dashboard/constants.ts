/**
 * Dashboard data constants. Replace with real API/data when wiring to backend.
 */

export const progressData = {
  labels: ['Sales', 'Traffic', 'Support', 'Growth'],
  data: [0.72, 0.85, 0.68, 0.92],
};

export const quickActions = [
  { id: '1', label: 'Report', icon: '📊' },
  { id: '2', label: 'Export', icon: '📤' },
  { id: '3', label: 'Share', icon: '🔗' },
  { id: '4', label: 'Settings', icon: '⚙️' },
];

export const stats = [
  { key: 'revenue', label: 'Revenue', value: '$12,450', change: '+12.5%', positive: true },
  { key: 'users', label: 'Active Users', value: '2,847', change: '+8.2%', positive: true },
  { key: 'orders', label: 'Orders', value: '384', change: '-2.1%', positive: false },
];

export const revenueLineData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [
    { data: [3200, 4100, 3800, 5200, 4800, 6100] },
    { data: [2800, 3500, 4200, 3900, 5100, 5500] },
  ],
  legend: ['Revenue', 'Orders'],
};
