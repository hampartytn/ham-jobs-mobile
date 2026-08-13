import { renderHook } from '@testing-library/react-native';
import * as ReactNative from 'react-native';

import { useResponsiveLayout } from './useResponsiveLayout';

jest.mock('react-native', () => {
  const actual =
    jest.requireActual<typeof import('react-native')>('react-native');

  Object.defineProperty(actual, 'useWindowDimensions', {
    configurable: true,
    value: jest.fn(),
  });

  return actual;
});

const useWindowDimensionsMock = jest.mocked(ReactNative.useWindowDimensions);

describe('useResponsiveLayout', () => {
  beforeEach(() => {
    useWindowDimensionsMock.mockReset();
  });

  test('identifies tablets from the shortest window dimension', async () => {
    useWindowDimensionsMock.mockReturnValue({
      fontScale: 1,
      height: 1024,
      scale: 2,
      width: 800,
    });

    const { result } = await renderHook(useResponsiveLayout);

    expect(result.current.isTablet).toBe(true);
    expect(result.current.contentWidth).toBe(720);
  });

  test('keeps phone content within the available width', async () => {
    useWindowDimensionsMock.mockReturnValue({
      fontScale: 1,
      height: 640,
      scale: 2,
      width: 360,
    });

    const { result } = await renderHook(useResponsiveLayout);

    expect(result.current.isTablet).toBe(false);
    expect(result.current.contentWidth).toBe(360);
  });
});
