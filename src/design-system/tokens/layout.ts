// Bootstrap 5 viewport thresholds. Product layouts may collapse earlier when content requires it.
export const layoutBreakpoints = [
  { name: 'xs', min: 0 },
  { name: 'sm', min: 576 },
  { name: 'md', min: 768 },
  { name: 'lg', min: 992 },
  { name: 'xl', min: 1200 },
  { name: 'xxl', min: 1400 },
] as const;
