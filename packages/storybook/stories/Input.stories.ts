import type { Meta, StoryObj } from '@storybook/html';

const SEARCH_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`;
const MAIL_ICON   = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`;

interface InputArgs {
  label:       string;
  placeholder: string;
  type:        'text' | 'email' | 'password' | 'number' | 'search';
  size:        'sm' | 'md' | 'lg';
  hint:        string;
  error:       string;
  disabled:    boolean;
  required:    boolean;
  readonly:    boolean;
  value:       string;
  prefixIcon:  string;
}

const meta: Meta<InputArgs> = {
  title: 'Components/Input',
  tags: ['autodocs'],
  render: (args) => `
    <ds-input
      label="${args.label}"
      placeholder="${args.placeholder}"
      type="${args.type}"
      size="${args.size}"
      hint="${args.hint || ''}"
      error="${args.error || ''}"
      value="${args.value || ''}"
      ${args.disabled  ? 'disabled'  : ''}
      ${args.required  ? 'required'  : ''}
      ${args.readonly  ? 'readonly'  : ''}
      ${args.prefixIcon ? `prefix-icon="${args.prefixIcon}"` : ''}
    ></ds-input>
  `,
  argTypes: {
    type:       { control: 'select', options: ['text', 'email', 'password', 'number', 'search'] },
    size:       { control: 'radio',  options: ['sm', 'md', 'lg'] },
    label:      { control: 'text' },
    placeholder:{ control: 'text' },
    hint:       { control: 'text' },
    error:      { control: 'text' },
    value:      { control: 'text' },
    disabled:   { control: 'boolean' },
    required:   { control: 'boolean' },
    readonly:   { control: 'boolean' },
    prefixIcon: { control: 'text' },
  },
  args: {
    label:       'Label',
    placeholder: 'Enter text...',
    type:        'text',
    size:        'md',
    hint:        '',
    error:       '',
    value:       '',
    disabled:    false,
    required:    false,
    readonly:    false,
    prefixIcon:  '',
  },
  parameters: {
    docs: {
      description: {
        component: `
The **ds-input** component provides a fully accessible text input with labels,
hint text, validation errors, prefix/suffix icons, and password visibility toggle.

\`\`\`html
<ds-input
  label="Email address"
  type="email"
  placeholder="you@example.com"
  hint="We'll never share your email"
  required
></ds-input>
\`\`\`
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj<InputArgs>;

export const Default: Story = {
  args: { label: 'Username', placeholder: 'Enter username' },
};
export const WithHint: Story = {
  args: {
    label:       'Email address',
    type:        'email',
    placeholder: 'you@example.com',
    hint:        'We will never share your email with anyone.',
  },
};
export const WithError: Story = {
  args: {
    label:       'Password',
    type:        'password',
    placeholder: 'Min. 8 characters',
    error:       'Password must be at least 8 characters long.',
    value:       'abc',
  },
};
export const PasswordInput: Story = {
  args: {
    label:       'Password',
    type:        'password',
    placeholder: 'Enter password',
    hint:        'Click the eye icon to toggle visibility.',
  },
};
export const WithSearchIcon: Story = {
  args: {
    label:       'Search',
    type:        'search',
    placeholder: 'Search components...',
    prefixIcon:  SEARCH_ICON,
  },
};
export const WithEmailIcon: Story = {
  args: {
    label:       'Email',
    type:        'email',
    placeholder: 'you@example.com',
    prefixIcon:  MAIL_ICON,
  },
};
export const Disabled: Story = {
  args: {
    label:    'Disabled field',
    value:    'Read only content',
    disabled: true,
  },
};
export const Required: Story = {
  args: {
    label:       'Full name',
    placeholder: 'John Doe',
    required:    true,
  },
};
export const Small: Story = {
  args: { label: 'Small input', size: 'sm', placeholder: 'Compact size' },
};
export const Large: Story = {
  args: { label: 'Large input', size: 'lg', placeholder: 'Spacious size' },
};

/** Form pattern: all states together */
export const FormExample: Story = {
  render: () => `
    <div style="display:flex; flex-direction:column; gap:16px; max-width:400px;">
      <ds-input label="Full Name" placeholder="John Doe" required></ds-input>
      <ds-input label="Email" type="email" placeholder="you@example.com"
        hint="We'll never share your email." required></ds-input>
      <ds-input label="Password" type="password" placeholder="Min. 8 characters"
        hint="Must contain uppercase, number, and symbol." required></ds-input>
      <ds-input label="Username" value="taken_name"
        error="This username is already taken. Please choose another."></ds-input>
      <ds-button variant="primary" full-width>Create Account</ds-button>
    </div>
  `,
  parameters: { controls: { disable: true } },
};
