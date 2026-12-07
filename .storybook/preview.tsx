import { useEffect } from 'react';
import type { Preview } from '@storybook/react-vite';
import type { ReactNode } from 'react';
import '../src/design-system/styles.css';

function ThemePreview({ theme, children }: { theme: string; children: ReactNode }) {
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  return <div data-theme={theme} style={{ color: 'var(--color-text-primary)', background: 'var(--color-surface-canvas)', padding: 'var(--space-24)', minHeight: '100%' }}>{children}</div>;
}

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Colour theme',
      toolbar: { icon: 'circlehollow', items: [{ value: 'light', title: 'Light' }, { value: 'dark', title: 'Dark' }], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [(Story, context) => <ThemePreview theme={context.globals.theme}><Story /></ThemePreview>],
  parameters: {
    layout: 'padded',
    backgrounds: { disable: true },
    viewport: { options: { mobile: { name: 'Mobile · 390', styles: { width: '390px', height: '844px' }, type: 'mobile' } } },
    options: {
      storySort: {
        method: 'alphabetical',
        order: [
          'Foundations', [
            'Tokens', ['Core Colours', 'Semantic Colours', 'Component Colours', 'Spacing', 'Border Radius', 'Elevation'],
            'Typography', ['All Styles', 'Titles', 'Text Extra Small', 'Text Small', 'Text Normal', 'Text Large'],
            'Layout', 'Icons', 'Focus', 'Motion',
          ],
          'Components', 'Playground',
        ],
      },
    },
  },
};
export default preview;
