import { Platform, StatusBar, StyleSheet, Text, View } from 'react-native';

import { SafeAreaScreen } from '../components/SafeAreaScreen';
import { useResponsiveLayout } from '../hooks/useResponsiveLayout';
import { colors, spacing, typography } from '../theme';

const { major, minor, patch } = Platform.constants.reactNativeVersion;
const isHermes = 'HermesInternal' in globalThis;

export const PlaceholderScreen = () => {
  const { contentWidth } = useResponsiveLayout();

  return (
    <SafeAreaScreen>
      <StatusBar barStyle="dark-content" />
      <View style={[styles.content, { maxWidth: contentWidth }]}>
        <Text style={styles.title}>HAM Jobs</Text>
        <Text style={styles.subtitle}>For Indian migrant workers</Text>
        <Text style={styles.status}>Step 2 — foundations ready</Text>
        <Text style={styles.runtime}>
          React Native {major}.{minor}.{patch} · Hermes{' '}
          {isHermes ? 'enabled' : 'not detected'}
        </Text>
      </View>
    </SafeAreaScreen>
  );
};

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    alignSelf: 'center',
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg,
    width: '100%',
  },
  runtime: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: spacing.sm,
  },
  status: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
    marginTop: spacing.xl,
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
  },
});
