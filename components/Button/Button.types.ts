export interface ButtonProps {
  title: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'gradient';
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
}
