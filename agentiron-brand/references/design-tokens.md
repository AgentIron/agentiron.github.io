# AgentIron Design Tokens

Complete token reference for export to CSS, Tailwind, JSON, or any design tool.

## Colors

### Primitive

| Name | Hex | RGB |
|------|-----|-----|
| amber-500 | `#D97706` | 217, 119, 6 |
| amber-600 | `#B45309` | 180, 83, 9 |
| amber-400 | `#F59E0B` | 245, 158, 11 |
| void-900 | `#0D0D12` | 13, 13, 18 |
| surface-800 | `#1A1A24` | 26, 26, 36 |
| warm-white | `#F5F5F0` | 245, 245, 240 |
| muted-gray | `#9CA3AF` | 156, 163, 175 |
| success-green | `#4ADE80` | 74, 222, 128 |

### Semantic

| Token | Value | Usage |
|-------|-------|-------|
| `--color-primary` | `#D97706` | Primary actions, links, accents |
| `--color-primary-hover` | `#F59E0B` | Primary hover state |
| `--color-primary-pressed` | `#B45309` | Primary pressed state |
| `--color-bg` | `#0D0D12` | Page background |
| `--color-surface` | `#1A1A24` | Cards, nav, panels |
| `--color-text-primary` | `#F5F5F0` | Headlines, important text |
| `--color-text-secondary` | `#9CA3AF` | Body, descriptions |
| `--color-text-muted` | `#6B7280` | Disabled, placeholders |
| `--color-success` | `#4ADE80` | Success states |
| `--color-border` | `rgba(255,255,255,0.08)` | Default borders |
| `--color-border-hover` | `rgba(217,119,6,0.3)` | Hover borders |

## Typography

### Font Stack

```css
--font-heading: 'Inter', system-ui, -apple-system, sans-serif;
--font-body: 'Inter', system-ui, -apple-system, sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', 'SF Mono', monospace;
```

### Scale

| Token | Size | Weight | Line-Height | Letter-Spacing |
|-------|------|--------|-------------|----------------|
| `text-hero` | clamp(3rem, 8vw, 6rem) | 900 | 1.0 | -0.02em |
| `text-h1` | clamp(2rem, 4vw, 3.5rem) | 800 | 1.1 | -0.01em |
| `text-h2` | clamp(1.5rem, 3vw, 2.5rem) | 700 | 1.2 | 0 |
| `text-h3` | 1.25rem | 700 | 1.3 | 0 |
| `text-body` | 1rem (16px) | 400 | 1.6 | 0 |
| `text-body-lg` | 1.125rem (18px) | 400 | 1.6 | 0 |
| `text-small` | 0.875rem (14px) | 400 | 1.5 | 0 |
| `text-caption` | 0.75rem (12px) | 500 | 1.4 | 0.05em |
| `text-mono` | 0.875rem (14px) | 400 | 1.5 | 0 |

## Spacing

| Token | Value |
|-------|-------|
| `space-1` | 4px |
| `space-2` | 8px |
| `space-3` | 12px |
| `space-4` | 16px |
| `space-6` | 24px |
| `space-8` | 32px |
| `space-12` | 48px |
| `space-16` | 64px |
| `space-24` | 96px |
| `space-32` | 128px |

## Radii

| Token | Value |
|-------|-------|
| `radius-sm` | 4px |
| `radius-md` | 8px |
| `radius-lg` | 12px |
| `radius-xl` | 16px |
| `radius-full` | 9999px |

## Shadows

| Token | Value |
|-------|-------|
| `shadow-sm` | 0 1px 2px rgba(0,0,0,0.1) |
| `shadow-md` | 0 4px 12px rgba(0,0,0,0.15) |
| `shadow-lg` | 0 8px 30px rgba(0,0,0,0.2) |
| `shadow-glow-amber` | 0 0 20px rgba(217,119,6,0.15), 0 0 40px rgba(217,119,6,0.05) |
| `shadow-card-hover` | 0 8px 30px rgba(0,0,0,0.3), 0 0 20px rgba(217,119,6,0.1) |

## Animation

| Token | Value |
|-------|-------|
| `duration-fast` | 150ms |
| `duration-normal` | 300ms |
| `duration-slow` | 500ms |
| `duration-entrance` | 700ms |
| `ease-default` | cubic-bezier(0.4, 0, 0.2, 1) |
| `ease-entrance` | cubic-bezier(0.16, 1, 0.3, 1) |
| `ease-bounce` | cubic-bezier(0.34, 1.56, 0.64, 1) |

## Tailwind Config Reference

```javascript
colors: {
  amber: { DEFAULT: '#D97706', dark: '#B45309', light: '#F59E0B' },
  void: '#0D0D12',
  surface: '#1A1A24',
  'warm-white': '#F5F5F0',
  'muted-gray': '#9CA3AF',
  success: '#4ADE80',
},
fontFamily: {
  sans: ['Inter', 'system-ui', 'sans-serif'],
  mono: ['JetBrains Mono', 'monospace'],
},
```

## JSON Export

```json
{
  "name": "AgentIron",
  "tagline": "Built to work, not just chat.",
  "colors": {
    "primary": "#D97706",
    "primaryHover": "#F59E0B",
    "primaryPressed": "#B45309",
    "background": "#0D0D12",
    "surface": "#1A1A24",
    "textPrimary": "#F5F5F0",
    "textSecondary": "#9CA3AF",
    "success": "#4ADE80",
    "border": "rgba(255,255,255,0.08)",
    "borderHover": "rgba(217,119,6,0.3)"
  },
  "fonts": {
    "heading": "Inter",
    "body": "Inter",
    "mono": "JetBrains Mono"
  },
  "urls": {
    "github": "https://github.com/AgentIron",
    "fonts": "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500&display=swap"
  }
}
```
