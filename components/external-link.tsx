import { type ComponentProps } from 'react';
import { Linking, Text } from 'react-native';

type Props = ComponentProps<typeof Text> & {
  href: string;
};

export function ExternalLink({ href, ...rest }: Props) {
  return (
    <Text
      {...rest}
      role="link"
      onPress={() => Linking.openURL(href)}
      accessibilityHint="Opens in a new window"
    />
  );
}
