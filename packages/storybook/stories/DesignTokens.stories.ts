import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Design Tokens/Overview',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Visual catalogue of all CSS custom properties in the design system.',
      },
    },
  },
};
export default meta;

const colorGroups = [
  {
    title: 'Primary (Brand)',
    tokens: [
      { name: '--ds-color-primary-50',  hex: '#eef2ff' },
      { name: '--ds-color-primary-100', hex: '#e0e7ff' },
      { name: '--ds-color-primary-200', hex: '#c7d2fe' },
      { name: '--ds-color-primary-300', hex: '#a5b4fc' },
      { name: '--ds-color-primary-400', hex: '#818cf8' },
      { name: '--ds-color-primary-500', hex: '#6366f1' },
      { name: '--ds-color-primary-600', hex: '#4f46e5' },
      { name: '--ds-color-primary-700', hex: '#4338ca' },
      { name: '--ds-color-primary-800', hex: '#3730a3' },
      { name: '--ds-color-primary-900', hex: '#312e81' },
    ],
  },
  {
    title: 'Neutral',
    tokens: [
      { name: '--ds-color-neutral-0',   hex: '#ffffff' },
      { name: '--ds-color-neutral-50',  hex: '#f8fafc' },
      { name: '--ds-color-neutral-100', hex: '#f1f5f9' },
      { name: '--ds-color-neutral-200', hex: '#e2e8f0' },
      { name: '--ds-color-neutral-300', hex: '#cbd5e1' },
      { name: '--ds-color-neutral-400', hex: '#94a3b8' },
      { name: '--ds-color-neutral-500', hex: '#64748b' },
      { name: '--ds-color-neutral-600', hex: '#475569' },
      { name: '--ds-color-neutral-700', hex: '#334155' },
      { name: '--ds-color-neutral-800', hex: '#1e293b' },
      { name: '--ds-color-neutral-900', hex: '#0f172a' },
    ],
  },
  {
    title: 'Semantic',
    tokens: [
      { name: '--ds-color-success-500', hex: '#22c55e' },
      { name: '--ds-color-warning-500', hex: '#f59e0b' },
      { name: '--ds-color-danger-500',  hex: '#ef4444' },
      { name: '--ds-color-info-500',    hex: '#3b82f6' },
    ],
  },
];

function colorSwatch(token: { name: string; hex: string }) {
  const isDark = parseInt(token.hex.replace('#', ''), 16) < 0xaaaaaa;
  return `
    <div style="
      display:flex;
      flex-direction:column;
      border-radius:8px;
      overflow:hidden;
      border:1px solid #e2e8f0;
      min-width:120px;
    ">
      <div style="height:56px;background:${token.hex};"></div>
      <div style="padding:8px;background:#fff;">
        <p style="margin:0;font-size:11px;font-family:monospace;color:#334155;word-break:break-all;">${token.name}</p>
        <p style="margin:4px 0 0;font-size:11px;color:#64748b;font-family:monospace;">${token.hex}</p>
      </div>
    </div>
  `;
}

export const Colors: StoryObj = {
  render: () => colorGroups.map(group => `
    <section style="margin-bottom:32px;">
      <h3 style="font-family:sans-serif;font-size:14px;color:#334155;margin:0 0 12px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;">${group.title}</h3>
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        ${group.tokens.map(colorSwatch).join('')}
      </div>
    </section>
  `).join(''),
  parameters: { controls: { disable: true } },
};

export const Typography: StoryObj = {
  render: () => `
    <div style="font-family:var(--ds-font-family-base,'Inter',sans-serif); max-width:600px;">
      <p style="color:#64748b;font-size:12px;text-transform:uppercase;letter-spacing:.08em;margin:0 0 16px;font-weight:600;">Type Scale</p>
      ${[
        { size: '--ds-font-size-xs',  label: 'XS — 0.75rem', sample: 'Caption text, labels' },
        { size: '--ds-font-size-sm',  label: 'SM — 0.875rem', sample: 'Body small, hints' },
        { size: '--ds-font-size-md',  label: 'MD — 1rem', sample: 'Body default' },
        { size: '--ds-font-size-lg',  label: 'LG — 1.125rem', sample: 'Lead paragraph' },
        { size: '--ds-font-size-xl',  label: 'XL — 1.25rem', sample: 'Subheading' },
        { size: '--ds-font-size-2xl', label: '2XL — 1.5rem', sample: 'Section heading' },
        { size: '--ds-font-size-3xl', label: '3XL — 1.875rem', sample: 'Page heading' },
      ].map(t => `
        <div style="display:flex;align-items:baseline;gap:16px;padding:10px 0;border-bottom:1px solid #f1f5f9;">
          <code style="font-size:11px;color:#64748b;font-family:monospace;min-width:160px;">${t.size}</code>
          <span style="font-size:var(${t.size});color:#0f172a;">${t.sample}</span>
        </div>
      `).join('')}
    </div>
  `,
  parameters: { controls: { disable: true } },
};

export const Spacing: StoryObj = {
  render: () => `
    <div style="font-family:sans-serif;">
      <p style="color:#64748b;font-size:12px;text-transform:uppercase;letter-spacing:.08em;margin:0 0 16px;font-weight:600;">Spacing Scale</p>
      ${[
        { token: '--ds-space-1',  value: '0.25rem / 4px' },
        { token: '--ds-space-2',  value: '0.5rem / 8px'  },
        { token: '--ds-space-3',  value: '0.75rem / 12px' },
        { token: '--ds-space-4',  value: '1rem / 16px'   },
        { token: '--ds-space-5',  value: '1.25rem / 20px' },
        { token: '--ds-space-6',  value: '1.5rem / 24px' },
        { token: '--ds-space-8',  value: '2rem / 32px'   },
        { token: '--ds-space-10', value: '2.5rem / 40px' },
        { token: '--ds-space-12', value: '3rem / 48px'   },
        { token: '--ds-space-16', value: '4rem / 64px'   },
      ].map(s => {
        const px = parseInt(s.value.split('/')[1]);
        return `
        <div style="display:flex;align-items:center;gap:16px;padding:6px 0;">
          <code style="font-size:11px;color:#64748b;font-family:monospace;min-width:140px;">${s.token}</code>
          <div style="height:16px;background:#6366f1;border-radius:2px;width:${px}px;"></div>
          <span style="font-size:12px;color:#94a3b8;">${s.value}</span>
        </div>
      `}).join('')}
    </div>
  `,
  parameters: { controls: { disable: true } },
};
