import type { PropsWithChildren } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { colors } from '../theme';

interface SafeAreaScreenProps {
  edges?: readonly Edge[];
  style?: StyleProp<ViewStyle>;
}

const DEFAULT_EDGES: readonly Edge[] = ['top', 'right', 'bottom', 'left'];

export const SafeAreaScreen = ({
  children,
  edges = DEFAULT_EDGES,
  style,
}: PropsWithChildren<SafeAreaScreenProps>) => (
  <SafeAreaView edges={edges} style={[styles.container, style]}>
    {children}
  </SafeAreaView>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    flex: 1,
  },
});
