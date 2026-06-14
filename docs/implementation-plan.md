# Salon de Neko Implementation Plan

## Scope

Build a Vite + React + Tailwind CSS single-page landing page for "Salon de Neko", a polished fictional luxury cat cafe for a Japanese audience. The original technical note says `Tailscale.css`, but this plan treats it as a contextual typo for Tailwind CSS. This worker owns only the project scaffold and this implementation plan. `src/App.jsx` and page/component implementation are owned by another worker.

## Mock References

- Top: `C:\Users\sweet\.codex\generated_images\019dde51-15b4-7360-a13f-45f4161a7145\ig_06dbd584fc7107250169f3492af4848191bd235dd761615214.png`
- Experience: `C:\Users\sweet\.codex\generated_images\019dde51-15b4-7360-a13f-45f4161a7145\ig_06dbd584fc7107250169f34a7a214c8191b605e1fca4f46f2d.png`
- Cats: `C:\Users\sweet\.codex\generated_images\019dde51-15b4-7360-a13f-45f4161a7145\ig_06dbd584fc7107250169f34abea6ac819183c0accca5e487b6.png`
- Menu: `C:\Users\sweet\.codex\generated_images\019dde51-15b4-7360-a13f-45f4161a7145\ig_06dbd584fc7107250169f34b11b2f88191a12e5cb915edbf53.png`
- Reservation: `C:\Users\sweet\.codex\generated_images\019dde51-15b4-7360-a13f-45f4161a7145\ig_06dbd584fc7107250169f34b6719548191ab5ab35b32793dec.png`
- Access: `C:\Users\sweet\.codex\generated_images\019dde51-15b4-7360-a13f-45f4161a7145\ig_06dbd584fc7107250169f34bb90fcc819198e72abdfeca3bf5.png`

## Technical Baseline

- Framework: React 18 with Vite.
- Styling: Tailwind CSS through local dependencies and PostCSS, not CDN.
- Entry point: `src/main.jsx` imports `src/App.jsx` and `src/styles.css`.
- Icons: Prefer `lucide-react` for navigation, section labels, reservation actions, and access details.
- Asset handling: Store generated or copied public assets under a future `public/` or `src/assets/` path. Keep source mock paths documented here for traceability.

## Page Structure

1. Top
   - First viewport should clearly establish the Salon de Neko name, premium Japanese cat cafe concept, and primary reservation action.
   - Use a strong visual asset inspired by the Top mock as the first-viewport signal.
   - Include compact navigation to Experience, Cats, Menu, Reservation, and Access.

2. Experience
   - Describe the cafe experience: arrival, quiet seating, meeting the cats, seasonal drinks, photo moments, and relaxed departure.
   - Use scan-friendly content blocks with restrained density.
   - Avoid marketing-style over-explaining inside the UI.

3. Cats
   - Present resident cats as repeated cards.
   - Each item should include name, personality, favorite spot, cafe mood, and availability/status.
   - Keep card radius at 8px or less unless a global design token changes this.

4. Menu
   - Show cafe menu items and prices with clear comparison.
   - Suggested groups: Drinks, Sweets, Light Meals, Seasonal Sets, Cat Treat Options.
   - Use compact rows or tables for repeated information.

5. Reservation
   - Provide a practical booking flow surface: date/time preference, party size, preferred seating, visit plan, contact fields, and submit CTA.
   - Include form states for empty, selected, focus, disabled, and submitted/confirmation.
   - Keep validation messaging concise and visible near fields.

6. Access
   - Include address, hours, phone/contact, nearest station, and simple map placeholder or generated visual.
   - Add concise transit notes and reservation-only policy.

## Color Palette

Use a refined, warm luxury cat cafe palette with enough contrast and variety:

- Porcelain White: `#F8F7F3` for primary page surfaces.
- Warm Ivory: `#EFECE4` for quiet section bands and soft backgrounds.
- Ink Charcoal: `#1F1E1B` for primary text and high-contrast UI.
- Soft Taupe: `#7B7468` for supporting text, borders, and subtle metadata.
- Champagne Gold: `#B89B5E` for premium highlights, dividers, and key actions.
- Espresso Brown: `#3A2F27` for deep anchors, footer, and elevated contrast areas.
- Sage Gray: `#A7AEA0` for calm accent states and secondary visual balance.

Avoid letting the page become a single beige or brown theme. Use Sage Gray, Champagne Gold, Porcelain White, and Ink Charcoal intentionally so sections remain distinct.

## Typography

- Primary UI font: `Inter`, with `Noto Sans JP` fallback for Japanese text.
- Display/brand font: `Cormorant Garamond`, with `Noto Serif JP` and `Georgia` fallback.
- Do not scale font size with viewport width.
- Letter spacing should remain `0` unless a specific brand wordmark treatment requires a tiny positive value.
- Keep hero-scale type only in the top section. Use smaller headings in cards, forms, and operational panels.

## Material And Asset Strategy

- Use the six mock images as visual direction, not direct runtime dependencies from the user profile path.
- If runtime images are needed, copy approved assets into the project or generate dedicated bitmap assets in a project-local asset folder.
- For section imagery, prefer real/generated bitmap visuals over SVG decoration.
- Avoid decorative gradient blobs, bokeh, and purely atmospheric backgrounds.
- If a map is not available, create a clean stylized static map panel with clear labels rather than an external map dependency.

## Responsive And Interaction Criteria

- Desktop target: 1440px and 1280px widths.
- Tablet target: 768px width.
- Mobile targets: 390px and 375px widths.
- Navigation must remain reachable and not overlap content.
- Form fields, menu rows, cards, and CTA buttons must have stable dimensions and no text clipping.
- Repeated cards should use consistent aspect ratios or min-height constraints.
- Hover/focus states should be visible and should not cause layout shift.
- Reservation success state should be visible without changing unrelated page layout.

## Browser Use Verification Criteria

When implementation is ready, verify with Browser Use or equivalent local browser inspection:

- Start the dev server with `npm run dev` after dependencies are installed.
- Open `http://127.0.0.1:5173/`.
- Capture desktop and mobile screenshots.
- Confirm no blank root, console runtime errors, or missing critical assets.
- Confirm all six sections render in order: Top, Experience, Cats, Menu, Reservation, Access.
- Confirm navigation links scroll to the correct sections.
- Confirm reservation form can be filled, submitted, and shows confirmation.
- Confirm text does not overlap or overflow at 375px, 390px, 768px, and desktop widths.
- Confirm visual palette does not collapse into a one-note beige/brown page.

## TODO

- [x] Create Vite project scaffold files.
- [x] Configure Tailwind CSS and PostCSS files.
- [x] Create React entry point that imports `src/App.jsx`.
- [x] Document mock references and implementation plan.
- [ ] Implement `src/App.jsx` and section components.
- [ ] Add `src/styles.css` with Tailwind directives and global base styles.
- [ ] Add project-local runtime image assets.
- [ ] Build responsive Top section from mock direction.
- [ ] Build cat cafe Experience section.
- [ ] Build resident Cats section.
- [ ] Build cafe Menu section.
- [ ] Build Reservation section with party size, seating, visit plan, and usable form state.
- [ ] Build Access section for cafe location, hours, and transit notes.
- [ ] Install dependencies.
- [ ] Run `npm run build`.
- [ ] Run Browser Use visual verification across target viewports.
