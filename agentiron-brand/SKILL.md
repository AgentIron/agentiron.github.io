---
name: agentiron-brand
description: AgentIron brand guidelines and design system for creating consistent marketing materials, websites, apps, and documentation. Use when working on anything related to AgentIron branding, visual identity, UI design, color schemes, typography, or tone of voice. Triggers for any AgentIron-related design task including websites, landing pages, logos, social media assets, documentation styling, presentations, or any output that represents the AgentIron project visually or in writing.
---

# AgentIron Brand Guidelines

## Project Identity

AgentIron is an open-source agent harness for coding and computer automation. Written in Rust. Tool-first, not chat-first. Free as in freedom and beer.

**Tagline:** "Built to work, not just chat."

**Tone:** Serious about the tech, approachable about the experience. "Built by hackers, polished for everyone." Direct, confident, un-corporate.

## Color Palette — "Warm Terminal"

| Token | Hex | Usage |
|-------|-----|-------|
| `--amber` | `#D97706` | Primary accent — CTAs, links, active states, highlights |
| `--amber-dark` | `#B45309` | Hover states, pressed states |
| `--amber-light` | `#F59E0B` | Gradients, glows, emphasis |
| `--void` | `#0D0D12` | Page background |
| `--surface` | `#1A1A24` | Cards, nav, panels, elevated surfaces |
| `--warm-white` | `#F5F5F0` | Primary text on dark |
| `--muted-gray` | `#9CA3AF` | Secondary text, descriptions |
| `--success` | `#4ADE80` | Success states, confirmations |
| `--border` | `rgba(255,255,255,0.08)` | Dividers, card borders |

**Rules:**
- Never use cold blues, purples, or cyans as primary accents. The warm amber is the differentiator.
- Dark backgrounds only. No light-mode unless explicitly requested by the user.
- Use `--surface` for any elevated card/panel, never pure white or bright gray.

## Typography

| Role | Font | Weights | Usage |
|------|------|---------|-------|
| Headings | Inter | 700, 800, 900 | All headlines, section titles |
| Body | Inter | 400, 500 | Paragraphs, descriptions |
| Code / Mono | JetBrains Mono | 400, 500 | Commands, technical labels, code blocks |

**Google Fonts URL:**
```
https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500&display=swap
```

## Logo

- **Asset:** `assets/logo-mark.png` — Abstract geometric "A" with bracket/harness motif
- **Usage:** Nav logo, favicon source, social avatar
- **Rules:**
  - Always maintain aspect ratio
  - On dark backgrounds: use amber-colored version or white version
  - Never distort, rotate, or add drop shadows
  - Minimum clear space: equal to the height of the mark on all sides

## Voice & Tone

**DO:**
- Speak directly to developers and technical users
- Use plain English for concepts
- Be confident but not arrogant
- Use "it" or "AgentIron" — not "we" or "our team"
- Contrast AgentIron against chat-first tools when relevant

**DON'T:**
- Use corporate buzzwords ("synergy", "leverage", "unlock")
- Sound like a sales pitch
- Over-promise or hype
- Use "we" as if there's a company behind it
- Sound like OpenAI, Anthropic, or Google marketing

## Component Patterns

### Cards
```
background: #1A1A24
border: 1px solid rgba(255,255,255,0.06)
border-radius: 12px
padding: 24px
hover: border-color transitions to rgba(217,119,6,0.3)
      subtle translateY(-4px) lift
```

### Primary Button
```
background: #D97706
color: #0D0D12 (void)
font-weight: 600
border-radius: 8px
hover: background #F59E0B, box-shadow with amber glow
```

### Secondary Button
```
background: transparent
border: 1px solid rgba(255,255,255,0.08)
color: #F5F5F0
hover: border rgba(217,119,6,0.3), background slightly lighter
```

### Code Block
```
font-family: JetBrains Mono
background: #1A1A24
border: 1px solid rgba(255,255,255,0.06)
border-radius: 8px
padding: 16px
```

## Gradient Patterns

**Hero Background:**
```css
background:
  radial-gradient(ellipse at 20% 20%, rgba(217,119,6,0.08) 0%, transparent 50%),
  radial-gradient(ellipse at 80% 80%, rgba(217,119,6,0.05) 0%, transparent 50%),
  radial-gradient(ellipse at 50% 50%, rgba(74,222,128,0.03) 0%, transparent 50%),
  #0D0D12;
background-size: 200% 200%;
animation: gradient-shift 15s ease infinite;
```

**Text Gradient (for emphasis):**
```css
background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
```

## Spacing & Layout

- Max container width: `1152px` (72rem)
- Page padding: `24px` mobile, `48px` desktop
- Section vertical spacing: `96px`–`128px`
- Card gap: `16px`
- Base border-radius: `8px` for buttons, `12px` for cards, `16px` for large panels

## Animation Defaults

- Entrance: `0.7s`, `ease: power3.out` (GSAP) or `cubic-bezier(0.16, 1, 0.3, 1)` (CSS)
- Hover transitions: `0.3s ease`
- Stagger delay: `0.1s` between siblings
- Scroll reveal trigger: `top 85%` of viewport

## What To Avoid

- Light mode (unless user explicitly requests)
- Blue/cyan/purple as primary accent colors
- Bouncy/ playful animations — keep motion subtle and purposeful
- Stock photos of robots, gears, or generic "AI" imagery
- Chat bubble icons as primary visual metaphor
- "We" / "our" pronouns in copy

## Reference Files

- `references/design-tokens.md` — Full token reference for CSS/Tailwind/JSON export
