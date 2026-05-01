import { addons } from '@storybook/manager-api';
import { create } from '@storybook/theming/create';

const dsTheme = create({
  base: 'light',
  brandTitle: 'DS Design System',
  brandUrl:   'https://github.com/your-org/design-system',
  brandImage: undefined,
  brandTarget: '_self',

  // Brand colors
  colorPrimary:   '#4f46e5',
  colorSecondary: '#6366f1',

  // UI
  appBg:          '#f8fafc',
  appContentBg:   '#ffffff',
  appBorderColor: '#e2e8f0',
  appBorderRadius: 8,

  // Typography
  fontBase: '"Inter", "Segoe UI", sans-serif',
  fontCode: '"JetBrains Mono", monospace',

  // Text
  textColor:        '#0f172a',
  textInverseColor: '#ffffff',
  textMutedColor:   '#64748b',

  // Toolbar
  barTextColor:      '#475569',
  barSelectedColor:  '#4f46e5',
  barBg:             '#ffffff',

  // Input fields
  inputBg:           '#ffffff',
  inputBorder:       '#cbd5e1',
  inputTextColor:    '#0f172a',
  inputBorderRadius: 6,
});

addons.setConfig({ theme: dsTheme });
