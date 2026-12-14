# DESIGN.md — Mari Belajar 123

## Visual World: Tactile Montessori Studio
Mari Belajar 123 is an inclusive, dyslexia-friendly number and basic arithmetic learning platform for Indonesian children. The visual world draws from physical Montessori learning boards: warm matte paper grounds, crisp cobalt and domain-coded learning blocks, high-legibility typography, and calm, tactile spring physics.

## Color Tokens
- **Grounds & Surfaces**
  - `--paper`: `#FAF7F0` (Warm matte Montessori board ground)
  - `--paper-warm`: `#F3EDE0` (Secondary band surface)
  - `--surface`: `#FFFFFF` (Elevated interactive cards & boards)
  - `--surface-tint`: `#F6F2E9` (Hover/pressed neutral surface)
- **Ink & Contrast**
  - `--ink`: `#17253B` (Primary headings & body — high contrast on warm paper)
  - `--ink-soft`: `#43536B` (Secondary copy)
  - `--ink-muted`: `#5D6C82` (Metadata & captions)
- **Primary Committed Accent**
  - `--cobalt`: `#1D56C8` / `--cobalt-dark`: `#143F96` / `--cobalt-soft`: `#E7EFFE`
- **Domain Block Accents**
  - **Mengenal Angka:** Marigold `#F0AD1A` (`--marigold-soft`: `#FEF4D6`, `--marigold-ink`: `#614100`)
  - **Pengurangan / Aritmatika:** Coral `#E45032` (`--coral-soft`: `#FDEBE6`, `--coral-ink`: `#7A2110`)
  - **Berhitung / Success:** Emerald `#178254` (`--emerald-soft`: `#E2F5EC`, `--emerald-ink`: `#0D4B30`)
  - **Pembagian:** Berry `#5A45C6` (`--berry-soft`: `#EEEAFD`, `--berry-ink`: `#2F2078`)

## Typography
- **Display:** `Lexend` (engineered for reading fluency and reduced visual crowding, tight `-0.025em` tracking, balanced headings)
- **Body & Numerals:** `Atkinson Hyperlegible` (distinctive letterforms for dyslexia & low-vision accessibility, `tabular-nums` for math problems and counters)
- **Base Size:** `18px` desktop (`16px` mobile) with `1.7` line-height and `68ch` max paragraph measure.

## Motion & React Architecture
- Wrapped in `<MotionConfig reducedMotion="user">` to honor `prefers-reduced-motion`.
- **SPA Routing (`src/components/AppRouter.jsx` & `src/hooks/useAppRouter.js`):** `history.pushState` + `popstate` preserves all legacy `.html` routes while enabling smooth `AnimatePresence` page transitions without full-page reloads.
- **Shared-Layout Morphing (`layoutId`):** Active navigation pill (`nav-active-pill`), hero number selector (`hero-number-pill`), and lesson stepper (`lesson-number-pill`).
- **Tactile Graphics:** Interactive HTML5 Canvas Montessori Sand Tray (`Hero.jsx`) with procedural sand grain, carved stroke depth, stencil guides (`1`, `2`, `3`, `+`, `−`), and wooden-bar sweep animation; interactive 10-frame Montessori bead visualizer; separated Operator Discovery (`OperatorsLesson`) vs progressive Berhitung Quiz (`ArithmeticLesson`) with dynamic block manipulatives (`MathManipulative`), animated SVG audio equalizer (`AudioWaveIcon`), celebration medal (`MontessoriMedalSvg`), SVG celebration burst (`CelebrationBurst`), scroll-linked progress bar (`useScroll` + `useSpring`), and spring-physics 3D tilt photo card (`useMotionValue` + `useTransform`).
