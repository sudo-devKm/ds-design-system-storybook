import type { Meta, StoryObj } from '@storybook/html';

interface BadgeArgs {
  label:   string;
  variant: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';
  size:    'sm' | 'md' | 'lg';
  pill:    boolean;
  dot:     boolean;
}

const meta: Meta<BadgeArgs> = {
  title: 'Components/Badge',
  tags: ['autodocs'],
  render: (args) => `
    <ds-badge
      variant="${args.variant}"
      size="${args.size}"
      ${args.pill ? 'pill' : ''}
      ${args.dot  ? 'dot'  : ''}
    >${args.label}</ds-badge>
  `,
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary','secondary','success','warning','danger','info','neutral'],
    },
    size:    { control: 'radio',   options: ['sm', 'md', 'lg'] },
    label:   { control: 'text' },
    pill:    { control: 'boolean' },
    dot:     { control: 'boolean', description: 'Show status dot before label' },
  },
  args: {
    label:   'Badge',
    variant: 'primary',
    size:    'md',
    pill:    false,
    dot:     false,
  },
};

export default meta;
type Story = StoryObj<BadgeArgs>;

export const Primary:   Story = { args: { variant: 'primary',   label: 'Primary'   } };
export const Success:   Story = { args: { variant: 'success',   label: 'Active'    } };
export const Warning:   Story = { args: { variant: 'warning',   label: 'Pending'   } };
export const Danger:    Story = { args: { variant: 'danger',    label: 'Blocked'   } };
export const Info:      Story = { args: { variant: 'info',      label: 'Info'      } };
export const Neutral:   Story = { args: { variant: 'neutral',   label: 'Archived'  } };
export const Pill:      Story = { args: { pill: true,           label: 'New'       } };
export const WithDot:   Story = { args: { dot: true, variant: 'success', label: 'Online' } };
export const Small:     Story = { args: { size: 'sm', label: 'small' } };

export const AllVariants: Story = {
  render: () => `
    <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
      <ds-badge variant="primary">Primary</ds-badge>
      <ds-badge variant="secondary">Secondary</ds-badge>
      <ds-badge variant="success" dot>Active</ds-badge>
      <ds-badge variant="warning" dot>Pending</ds-badge>
      <ds-badge variant="danger" dot>Blocked</ds-badge>
      <ds-badge variant="info">Info</ds-badge>
      <ds-badge variant="neutral">Archived</ds-badge>
    </div>
  `,
  parameters: { controls: { disable: true } },
};

export const StatusPills: Story = {
  render: () => `
    <div style="display:flex; flex-wrap:wrap; gap:8px;">
      <ds-badge variant="success" pill dot>Online</ds-badge>
      <ds-badge variant="warning" pill dot>Away</ds-badge>
      <ds-badge variant="danger"  pill dot>Offline</ds-badge>
      <ds-badge variant="neutral" pill dot>Unknown</ds-badge>
    </div>
  `,
  parameters: { controls: { disable: true } },
};
