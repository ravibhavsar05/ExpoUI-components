export interface AvatarProps {
  source?: { uri: string } | number;
  size?: 'sm' | 'md' | 'lg';
  fallback?: string;
}
