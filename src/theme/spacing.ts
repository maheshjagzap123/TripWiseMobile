export const spacing = {
  none: 0,
  xs: 4,     // Micro spacing
  sm: 8,     // Standard grid unit
  md: 16,    // 2x grid unit (default padding)
  lg: 24,    // 3x grid unit (sections)
  xl: 32,    // 4x grid unit (large margins)
  xxl: 48,   // 6x grid unit (hero headers)
  xxxl: 64,  // 8x grid unit
} as const;

export const borderRadius = {
  none: 0,
  sm: 8,
  md: 12,
  lg: 16,    // Primary card border radius (as requested: 16px)
  xl: 20,    // High rounded corners (16-20px)
  round: 9999,
} as const;

export type Spacing = typeof spacing;
export type BorderRadius = typeof borderRadius;
