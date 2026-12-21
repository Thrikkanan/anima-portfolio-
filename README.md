# Athul Krishnan — Video Editor & Videographer Portfolio

A dark, animated one-page portfolio in the style of moncy.dev: a WebGL hero with an animated 3D character portrait (hologram materialise intro, particle aura, mouse parallax, scroll dissolve), smooth scrolling, scroll-triggered reveals, a career timeline, generative project covers, a tools marquee, and a contact section.

Built with **React 19 + Vite + Three.js + Lenis**. All animations are hand-written CSS / shaders — no animation library required.

## Run it

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # production build → dist/
npm run preview    # preview the production build
```

> On Windows PowerShell, if `npm` is blocked by the execution policy, use `npm.cmd` instead (e.g. `npm.cmd run dev`).

## Make it yours

**Everything personal lives in one file: [`src/data/content.js`](src/data/content.js).**

| What | Where |
| --- | --- |
| Name, logo, email, location, availability | `content.meta` |
| Navigation links | `content.nav` |
| Hero greeting, rotating roles, intro line | `content.hero` |
| About statement, paragraph, stats, ID card | `content.about` |
| Career timeline entries | `content.experience` |
| Projects (title, category, tools, link, cover art) | `content.projects` |
| Marquee rows + skill groups | `content.stack` |
| Social links | `content.socials` |

### Project covers

Each project picks a generative SVG cover with the `art` field:

`orb` · `blob` · `waves` · `cubes` · `type` · `rings`

Set `wide: true` to make a project span the full row. Replace `href` with the live project URL.
If you'd rather use real screenshots, swap `<ProjectArt />` inside `src/components/Work.jsx` for an `<img>`.

### Colours & fonts

- Palette, spacing and easing tokens: top of `src/styles/base.css` (`:root`)
- Display font: **Clash Display** (self-hosted in `public/fonts/`)
- Body / mono fonts: **Geist** and **Geist Mono** via `@fontsource-variable`

## Structure

```
src/
  data/content.js          ← edit your content here
  components/
    Nav.jsx                fixed nav + full-screen mobile menu
    Hero.jsx               headline, rotating role slot
    HeroScene.jsx          Three.js hero: animated character plane + GLSL particle aura
    About.jsx              statement reveal, stats, ID card
    Experience.jsx         timeline
    Work.jsx               project grid
    ProjectArt.jsx         generative SVG covers
    Stack.jsx              tilted marquee + skill groups
    Contact.jsx            email, copy button, socials, footer
    Cursor.jsx             custom cursor (desktop only)
    Chrome.jsx             film grain + scroll progress bar
  styles/                  base.css · nav.css · hero.css · sections.css
  App.jsx                  Lenis smooth scroll + reveal observer
```

## Details worth knowing

- **Accessibility / motion:** `prefers-reduced-motion` is respected — Lenis and the WebGL loop are disabled, reveals show instantly. The mobile menu is keyboard-operable (`Esc` closes it).
- **Performance:** the WebGL loop pauses when the hero is off-screen or the tab is hidden, particle counts drop on mobile, and the renderer caps DPR at 2.
- **No WebGL?** The hero falls back to a plain floating `<img>` of the character (`src/assets/hero-character.webp`).
- **Hero character art:** replace `src/assets/hero-character.webp` with any transparent-background cutout (same approximate aspect) to swap the portrait. `HeroScene.jsx` keys its layout off the cutout's silhouette, so keep the subject centred.
- **Theme:** dark only, by design.

## Deploy

Any static host works. Build command `npm run build`, output directory `dist`.

- **Vercel:** import the repo → framework preset *Vite*.
- **Netlify:** build `npm run build`, publish `dist`.
- **GitHub Pages:** already live at `https://thrikkanan.github.io/anima-portfolio-/`. The built site is published to the `gh-pages` branch, and **Settings → Pages → Source** is set to *Deploy from a branch → gh-pages / (root)*.

  To publish an update after editing content:

  ```bash
  npm run deploy      # builds dist/ and pushes it to the gh-pages branch
  ```

  The build uses relative asset paths (`base: './'` in `vite.config.js`) and `public/.nojekyll`, so it works at any repo name or sub-path — no config change needed. For a user site repo named `<username>.github.io` the URL is simply `https://<username>.github.io/`.
