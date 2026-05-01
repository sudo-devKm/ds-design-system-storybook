import type { Meta, StoryObj } from '@storybook/html';

const CHEVRON_RIGHT = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>`;
const PLUS_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`;
const TRASH_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`;

interface ButtonArgs {
  label:     string;
  variant:   'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
  size:      'sm' | 'md' | 'lg';
  disabled:  boolean;
  loading:   boolean;
  fullWidth: boolean;
  iconLeft:  string;
  iconRight: string;
}

const meta: Meta<ButtonArgs> = {
  title: 'Components/Button',
  tags: ['autodocs'],
  render: (args) => `
    <ds-button
      variant="${args.variant}"
      size="${args.size}"
      ${args.disabled  ? 'disabled'   : ''}
      ${args.loading   ? 'loading'    : ''}
      ${args.fullWidth ? 'full-width' : ''}
      ${args.iconLeft  ? `icon-left="${args.iconLeft}"` : ''}
      ${args.iconRight ? `icon-right="${args.iconRight}"` : ''}
    >${args.label}</ds-button>
  `,
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'ghost', 'danger', 'success'],
      description: 'Visual style variant',
      table: { defaultValue: { summary: 'primary' } },
    },
    size: {
      control: 'radio',
      options: ['sm', 'md', 'lg'],
      description: 'Button size',
      table: { defaultValue: { summary: 'md' } },
    },
    label:     { control: 'text',     description: 'Button label text' },
    disabled:  { control: 'boolean',  description: 'Disables the button' },
    loading:   { control: 'boolean',  description: 'Shows a spinner and disables interaction' },
    fullWidth: { control: 'boolean',  description: 'Stretches to fill the container' },
    iconLeft:  { control: 'text',     description: 'SVG string for left icon' },
    iconRight: { control: 'text',     description: 'SVG string for right icon' },
  },
  args: {
    label:     'Button',
    variant:   'primary',
    size:      'md',
    disabled:  false,
    loading:   false,
    fullWidth: false,
    iconLeft:  '',
    iconRight: '',
  },
  parameters: {
    docs: {
      description: {
        component: `
The **ds-button** component supports five semantic variants, three sizes, loading states,
disabled states, and optional leading/trailing SVG icons.

\`\`\`html
<ds-button variant="primary" size="md">Click me</ds-button>
\`\`\`

### Angular Usage
\`\`\`ts
// In app.module.ts
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { defineCustomElements } from '@ds/components/loader';
defineCustomElements();

@NgModule({ schemas: [CUSTOM_ELEMENTS_SCHEMA] })
\`\`\`
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj<ButtonArgs>;

export const Primary: Story = { args: { variant: 'primary', label: 'Primary Button' } };
export const Secondary: Story = { args: { variant: 'secondary', label: 'Secondary Button' } };
export const Ghost: Story = { args: { variant: 'ghost', label: 'Ghost Button' } };
export const Danger: Story = { args: { variant: 'danger', label: 'Delete Item' } };
export const Success: Story = { args: { variant: 'success', label: 'Confirm' } };
export const Loading: Story = { args: { loading: true, label: 'Saving...' } };
export const Disabled: Story = { args: { disabled: true, label: 'Disabled' } };
export const Small: Story = { args: { size: 'sm', label: 'Small' } };
export const Large: Story = { args: { size: 'lg', label: 'Large Button' } };
export const WithIconLeft: Story = {
  args: { label: 'Add Item', iconLeft: PLUS_ICON },
};
export const WithIconRight: Story = {
  args: { label: 'Continue', iconRight: CHEVRON_RIGHT },
};
export const DangerWithIcon: Story = {
  args: { variant: 'danger', label: 'Delete', iconLeft: TRASH_ICON },
};

/** Shows all variants side by side for quick comparison */
export const AllVariants: Story = {
  render: () => `
    <div style="display:flex; flex-wrap:wrap; gap:12px; align-items:center;">
      <ds-button variant="primary">Primary</ds-button>
      <ds-button variant="secondary">Secondary</ds-button>
      <ds-button variant="ghost">Ghost</ds-button>
      <ds-button variant="danger">Danger</ds-button>
      <ds-button variant="success">Success</ds-button>
    </div>
  `,
  parameters: { controls: { disable: true } },
};

/** Shows all sizes */
export const AllSizes: Story = {
  render: () => `
    <div style="display:flex; flex-wrap:wrap; gap:12px; align-items:center;">
      <ds-button size="sm">Small</ds-button>
      <ds-button size="md">Medium</ds-button>
      <ds-button size="lg">Large</ds-button>
    </div>
  `,
  parameters: { controls: { disable: true } },
};
