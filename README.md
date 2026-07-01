<sub>*Hero made by [@ybouane](https://x.com/ybouane).*</sub>
<p align="center">
  <img src="https://crazygl.com/heroes/hero-text-glitch-hover/banner-full.png" alt="Text Glitch Hover" width="640">
</p>

# @crazygl/hero-text-glitch-hover

Heading sits calm until you hover, then snaps into an RGB-split glitch. Stops cleanly on leave — restraint with a payoff.

## Demo
[Text Glitch Hover](https://crazygl.com/hero/text-glitch-hover)

## Install

```bash
npm install @crazygl/hero-text-glitch-hover
```

## Usage

```tsx
import TextGlitchHover from '@crazygl/hero-text-glitch-hover';

export default function Hero() {
  return (
    <TextGlitchHover
      heading="hover to glitch"
      amplitude={8}
      redColor="#ff3a55"
      cyanColor="#3affff"
    />
  );
}
```

## Customise

- **Content** — `heading` text.
- **Glitch** — `amplitude` (px the colour layers jitter on hover).
- **Colours** — `textColor` (base), `redColor`, `cyanColor`, plus `fontSize`, `headingFontFamily`, `headingFontWeight`.
- **Backdrop** — `transparentBackground` toggle and `bgColor`.

## Best for

- SaaS and developer-tool landing pages that want a cyberpunk / terminal edge.
- Portfolios and agency sites where a single bold wordmark carries the page.
- Product launches wanting a subtle "hover me" interaction without heavy motion.



This hero is part of [CrazyGL](https://crazygl.com), a collection of production-ready WebGL, canvas, 3D, and typography effects. Every CrazyGL hero ships with an agent-ready `SKILL.md` file that helps developers and coding agents adapt the effect into custom landing pages and interactive experiences.
