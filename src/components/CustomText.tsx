
import React from 'react';
import { Text as RNText, TextProps, StyleSheet } from 'react-native';
import COLORS from '@/theme/colors';

type Variant = 'title' | 'subtitle' | 'body' | 'caption';

interface Props extends TextProps {
  variant?: Variant;
  color?: string;
  weight?: 'regular' | 'medium' | 'bold';
  children: React.ReactNode;
}

const CustomText: React.FC<Props> = ({
  variant = 'body',
  color = COLORS.white,
  weight = 'regular',
  children,
  style,
  ...props
}) => {
  return (
    <RNText
      style={[
        styles.base,
        styles[variant],
        { color },
        weightStyles[weight],
        style,
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
};

const styles = StyleSheet.create({
  base: {
    fontFamily: 'System',
  },
  title: {
    fontSize: 22,
    lineHeight: 28,
  },
  subtitle: {
    fontSize: 18,
    lineHeight: 24,
  },
  body: {
    fontSize: 16,
    lineHeight: 22,
  },
  caption: {
    fontSize: 13,
    lineHeight: 18,
  },
});

const weightStyles = StyleSheet.create({
  regular: {
    fontWeight: '400',
  },
  medium: {
    fontWeight: '500',
  },
  bold: {
    fontWeight: '700',
  },
});

export default CustomText;
