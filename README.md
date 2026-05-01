# DS Design System Monorepo

A production-ready design system built with **Stencil** web components, **Storybook** for documentation, and seamless **Angular** integration — managed with **pnpm workspaces**.

---

## 📁 Repository Structure

```
design-system-monorepo/
├── pnpm-workspace.yaml          # Workspace definition
├── package.json                 # Root scripts
│
├── packages/
│   ├── design-system/           # @ds/components — Stencil web components
│   │   ├── stencil.config.ts
│   │   └── src/
│   │       ├── styles/
│   │       │   └── global.css   # CSS design tokens (:root variables)
│   │       ├── components/
│   │       │   ├── ds-button/   # <ds-button>
│   │       │   ├── ds-input/    # <ds-input>
│   │       │   ├── ds-badge/    # <ds-badge>
│   │       │   └── ds-card/     # <ds-card>
│   │       └── index.ts
│   │
│   └── storybook/               # @ds/storybook — Storybook docs
│       ├── .storybook/
│       │   ├── main.ts          # Storybook config (HTML/Webpack5)
│       │   ├── preview.ts       # Global decorators, registerCustomElements
│       │   └── manager.ts       # Custom DS theme for Storybook UI
│       └── stories/
│           ├── Button.stories.ts
│           ├── Input.stories.ts
│           ├── Badge.stories.ts
│           └── DesignTokens.stories.ts
│
└── apps/
    └── angular-app/             # @ds/angular-app — Angular consumer
        ├── angular.json
        └── src/
            ├── app.module.ts    # CUSTOM_ELEMENTS_SCHEMA + defineCustomElements
            ├── main.ts
            ├── styles.scss
            └── pages/
                └── demo-page/   # Full demo page using all DS components
```

---

## 🚀 Getting Started

### Prerequisites

| Tool | Version  |
|------|----------|
| Node | ≥ 18.x   |
| pnpm | ≥ 9.x    |

```bash
# Install pnpm globally
npm install -g pnpm@latest
```

### 1. Install all dependencies

```bash
pnpm install
```

### 2. Build the design system

```bash
pnpm build
# or build all packages in order:
pnpm build:all
```

### 3. Launch Storybook

```bash
pnpm storybook
# Opens at http://localhost:6006
```

### 4. Run the Angular app

```bash
cd apps/angular-app
pnpm start
# Opens at http://localhost:4200
```

---

## 🧱 Components

### `<ds-button>`

```html
<ds-button variant="primary" size="md">Click me</ds-button>
<ds-button variant="secondary" loading>Saving…</ds-button>
<ds-button variant="danger" disabled>Delete</ds-button>
```

| Prop        | Type                                            | Default     |
|-------------|-------------------------------------------------|-------------|
| `variant`   | `primary\|secondary\|ghost\|danger\|success`    | `primary`   |
| `size`      | `sm\|md\|lg`                                    | `md`        |
| `disabled`  | `boolean`                                       | `false`     |
| `loading`   | `boolean`                                       | `false`     |
| `fullWidth` | `boolean`                                       | `false`     |
| `iconLeft`  | `string` (SVG)                                  | —           |
| `iconRight` | `string` (SVG)                                  | —           |
| `ariaLabel` | `string`                                        | —           |

**Events:** `dsClick`

---

### `<ds-input>`

```html
<ds-input
  label="Email"
  type="email"
  placeholder="you@example.com"
  hint="We'll never share your email."
  required
></ds-input>
```

| Prop          | Type                                        | Default  |
|---------------|---------------------------------------------|----------|
| `type`        | `text\|email\|password\|number\|search\|...`| `text`   |
| `size`        | `sm\|md\|lg`                                | `md`     |
| `label`       | `string`                                    | —        |
| `value`       | `string`                                    | `''`     |
| `placeholder` | `string`                                    | —        |
| `hint`        | `string`                                    | —        |
| `error`       | `string`                                    | —        |
| `disabled`    | `boolean`                                   | `false`  |
| `required`    | `boolean`                                   | `false`  |
| `readonly`    | `boolean`                                   | `false`  |
| `prefixIcon`  | `string` (SVG)                              | —        |
| `suffixIcon`  | `string` (SVG)                              | —        |

**Events:** `dsInput`, `dsChange`, `dsFocus`, `dsBlur`

---

### `<ds-badge>`

```html
<ds-badge variant="success" pill dot>Active</ds-badge>
```

| Prop      | Type                                                          | Default   |
|-----------|---------------------------------------------------------------|-----------|
| `variant` | `primary\|secondary\|success\|warning\|danger\|info\|neutral`| `primary` |
| `size`    | `sm\|md\|lg`                                                  | `md`      |
| `pill`    | `boolean`                                                     | `false`   |
| `dot`     | `boolean`                                                     | `false`   |

---

### `<ds-card>`

```html
<ds-card elevation="raised" hoverable>
  <div slot="header">Card Title</div>
  <p>Card content goes here.</p>
  <div slot="footer">Footer actions</div>
</ds-card>
```

| Prop        | Type                       | Default  |
|-------------|----------------------------|----------|
| `elevation` | `flat\|raised\|floating`   | `raised` |
| `padding`   | `none\|sm\|md\|lg`         | `md`     |
| `hoverable` | `boolean`                  | `false`  |
| `bordered`  | `boolean`                  | `true`   |

**Slots:** `header`, `default`, `footer`

---

## 🎨 Design Tokens

All design tokens are CSS custom properties defined in `packages/design-system/src/styles/global.css`.

```css
/* Colors */
--ds-color-primary-600: #4f46e5;
--ds-color-success-500: #22c55e;
--ds-color-danger-500:  #ef4444;

/* Typography */
--ds-font-size-md: 1rem;
--ds-font-weight-semibold: 600;

/* Spacing */
--ds-space-4: 1rem;
--ds-space-8: 2rem;

/* Radius */
--ds-radius-md: 0.375rem;
--ds-radius-full: 9999px;

/* Shadows */
--ds-shadow-md: 0 4px 6px -1px rgba(0,0,0,0.07),...;
```

---

## 🅰️ Angular Integration

### 1. Register custom elements once (in `app.module.ts`)

```typescript
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { defineCustomElements } from '@ds/components/loader';

defineCustomElements(window);  // ← registers all DS web components

@NgModule({
  schemas: [CUSTOM_ELEMENTS_SCHEMA],  // ← allows unknown HTML elements
})
export class AppModule {}
```

### 2. Import global CSS in `angular.json`

```json
"styles": [
  "node_modules/@ds/components/dist/ds-components/ds-components.css",
  "src/styles.scss"
]
```

### 3. Use in templates

```html
<!-- Property binding for Stencil props -->
<ds-button
  variant="primary"
  [attr.loading]="isLoading || null"
  (dsClick)="handleClick()"
>
  Submit
</ds-button>

<!-- Handling two-way data with dsInput event -->
<ds-input
  label="Email"
  type="email"
  [attr.value]="emailValue"
  [attr.error]="emailError || null"
  (dsInput)="onEmailInput($event)"
></ds-input>
```

> **Tip:** Use `[attr.prop]="value || null"` for boolean-like Stencil props — passing `null` removes the attribute entirely, which is how Stencil detects `false` for reflected props.

---

## 📦 pnpm Commands Reference

| Command               | Description                             |
|-----------------------|-----------------------------------------|
| `pnpm install`        | Install all workspace dependencies      |
| `pnpm build`          | Build `@ds/components`                  |
| `pnpm build:all`      | Build all packages recursively          |
| `pnpm storybook`      | Start Storybook dev server (port 6006)  |
| `pnpm build:storybook`| Build static Storybook site             |
| `pnpm dev`            | Watch-build components + Storybook      |
| `pnpm lint`           | Lint all packages                       |
| `pnpm test`           | Run all tests                           |
| `pnpm clean`          | Remove all build artifacts              |

---

## 🛠 Development Workflow

```bash
# Terminal 1 — Watch-compile Stencil components
pnpm --filter @ds/components dev

# Terminal 2 — Run Storybook (auto-refreshes when components rebuild)
pnpm --filter @ds/storybook storybook

# Terminal 3 — Angular app (also picks up rebuilt components)
cd apps/angular-app && pnpm start
```

---

## ➕ Adding a New Component

```bash
# 1. Create the component folder
mkdir packages/design-system/src/components/ds-my-component

# 2. Create component files
touch packages/design-system/src/components/ds-my-component/ds-my-component.tsx
touch packages/design-system/src/components/ds-my-component/ds-my-component.css

# 3. Export from index.ts
echo "export { DsMyComponent } from './components/ds-my-component/ds-my-component';" \
  >> packages/design-system/src/index.ts

# 4. Add a story
touch packages/storybook/stories/MyComponent.stories.ts

# 5. Rebuild
pnpm build
```

---

## 🧪 Testing

```bash
# Unit tests (Stencil)
pnpm --filter @ds/components test

# Watch mode
pnpm --filter @ds/components test:watch
```

---

## 📄 License

MIT
