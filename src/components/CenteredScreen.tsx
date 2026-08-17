import type { PropsWithChildren } from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';

import { useResponsiveLayout } from '../hooks/useResponsiveLayout';
import { colors, spacing, typography } from '../theme';
import { SafeAreaScreen } from './SafeAreaScreen';

interface CenteredScreenProps {
  subtitle?: string;
  title: string;
}

export const CenteredScreen = ({
  children,
  subtitle,
  title,
}: PropsWithChildren<CenteredScreenProps>) => {
  const { contentWidth } = useResponsiveLayout();

  return (
    <SafeAreaScreen>
      <StatusBar barStyle="dark-content" />
      <View style={[styles.content, { maxWidth: contentWidth }]}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        {children ? <View style={styles.actions}>{children}</View> : null}
      </View>
    </SafeAreaScreen>
  );
};

const styles = StyleSheet.create({
  actions: {
    alignSelf: 'stretch',
    gap: spacing.md,
    marginTop: spacing.xl,
  },
  content: {
    alignItems: 'center',
    alignSelf: 'center',
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg,
    width: '100%',
  },
  subtitle: {
    ...typography.subtitle,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  title: {
    ...typography.title,
    color: colors.textPrimary,
    textAlign: 'center',
  },
});
