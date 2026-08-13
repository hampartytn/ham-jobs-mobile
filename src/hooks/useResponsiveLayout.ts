import { useWindowDimensions } from 'react-native';

import { breakpoints, layout } from '../theme';

export const useResponsiveLayout = () => {
  const { fontScale, height, scale, width } = useWindowDimensions();
  const shortestSide = Math.min(width, height);

  return {
    contentWidth: Math.min(width, layout.maximumContentWidth),
    fontScale,
    height,
    isTablet: shortestSide >= breakpoints.tablet,
    scale,
    width,
  };
};
