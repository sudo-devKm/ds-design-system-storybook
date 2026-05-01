import type { Preview } from '@storybook/html';
import { defineCustomElements } from '@ds/components/loader';

// Register all Stencil web components
defineCustomElements();

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      toc: true,
    },
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#f8fafc' },
        { name: 'dark',  value: '#0f172a' },
        { name: 'white', value: '#ffffff' },
      ],
    },
    viewport: {
      viewports: {
        mobile:  { name: 'Mobile',  styles: { width: '390px',  height: '844px'  } },
        tablet:  { name: 'Tablet',  styles: { width: '768px',  height: '1024px' } },
        desktop: { name: 'Desktop', styles: { width: '1280px', height: '800px'  } },
      },
    },
  },
  decorators: [
    (story) => {
      const wrapper = document.createElement('div');
      wrapper.style.cssText = `
        font-family: var(--ds-font-family-base, 'Inter', sans-serif);
        padding: 2rem;
        min-height: 100px;
      `;
      wrapper.innerHTML = story() as string;
      return wrapper;
    },
  ],
  globalTypes: {
    theme: {
      description: 'Global theme for components',
      defaultValue: 'light',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: ['light', 'dark'],
        dynamicTitle: true,
      },
    },
  },
};

export default preview;
