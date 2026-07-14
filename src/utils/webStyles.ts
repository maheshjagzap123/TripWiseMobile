import { Platform } from 'react-native';

/**
 * Web-specific styles to enable proper scrolling in ScrollView
 * React Native Web needs explicit overflow styles for scrolling to work
 */
export const webScrollViewStyle = Platform.select({
  web: {
    overflow: 'auto' as any,
    flex: 1,
  },
  default: {},
});

/**
 * Web-specific content container style
 */
export const webScrollContentStyle = Platform.select({
  web: {
    minHeight: '100%' as any,
  },
  default: {},
});
