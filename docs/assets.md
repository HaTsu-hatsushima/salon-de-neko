# Asset Inventory

## Imported Images

| Asset | Source | Destination | Intended use |
| --- | --- | --- | --- |
| hero-interior | `C:\Users\sweet\.codex\generated_images\019dde51-15b4-7360-a13f-45f4161a7145\ig_06dbd584fc7107250169f353a43bc08191a3d60d8146350f41.png` | `public/assets/images/hero-interior.png` | Main hero image for the first viewport. |
| experience-interior | `C:\Users\sweet\.codex\generated_images\019dde51-15b4-7360-a13f-45f4161a7145\ig_06dbd584fc7107250169f353ea0da081919ee9945b09e55c56.png` | `public/assets/images/experience-interior.png` | Interior image for the cafe experience section. |
| cats-contact-sheet | `C:\Users\sweet\.codex\generated_images\019dde51-15b4-7360-a13f-45f4161a7145\ig_06dbd584fc7107250169f35418cd048191b9f0b152b8328ed4.png` | `public/assets/images/cats-contact-sheet.png` | Original 2x2 cat contact sheet kept for reference or overview layouts. |
| menu-still-life | `C:\Users\sweet\.codex\generated_images\019dde51-15b4-7360-a13f-45f4161a7145\ig_06dbd584fc7107250169f354727db081918daf8800c40d3885.png` | `public/assets/images/menu-still-life.png` | Menu and food/drink section image. |
| reservation-table | `C:\Users\sweet\.codex\generated_images\019dde51-15b4-7360-a13f-45f4161a7145\ig_06dbd584fc7107250169f354b99bc4819183e7a875197ab3de.png` | `public/assets/images/reservation-table.png` | Reservation or booking section image. |
| access-storefront | `C:\Users\sweet\.codex\generated_images\019dde51-15b4-7360-a13f-45f4161a7145\ig_06dbd584fc7107250169f354f8db588191ae7c693923d5c2e4.png` | `public/assets/images/access-storefront.png` | Access, storefront, or location section image. |

## Cropped Cat Images

The `cats-contact-sheet` image was split into four equal 627x627 crops and saved as individual cat profile images.

| Cat | Destination | Crop position |
| --- | --- | --- |
| Mugi | `public/assets/images/cats/mugi.png` | Top left |
| Sora | `public/assets/images/cats/sora.png` | Top right |
| Rin | `public/assets/images/cats/rin.png` | Bottom left |
| Haku | `public/assets/images/cats/haku.png` | Bottom right |

## Transparent Cat Images

Two transparent PNG sets are available:

- `public/assets/images/cats-transparent/`: alpha cutouts made from the original cat profile crops. These preserve the original photos, but some chair/window/background fragments remain because the source photos were not shot on a flat key background.
- `public/assets/images/cats-transparent-ai/`: cleaner AI-regenerated cat-only cutouts made on a flat chroma-key background and converted to alpha. These are better as reusable design assets.

| Cat | Original-preserving cutout | Clean AI cutout |
| --- | --- | --- |
| Mugi | `public/assets/images/cats-transparent/mugi.png` | `public/assets/images/cats-transparent-ai/mugi.png` |
| Sora | `public/assets/images/cats-transparent/sora.png` | `public/assets/images/cats-transparent-ai/sora.png` |
| Rin | `public/assets/images/cats-transparent/rin.png` | `public/assets/images/cats-transparent-ai/rin.png` |
| Haku | `public/assets/images/cats-transparent/haku.png` | `public/assets/images/cats-transparent-ai/haku.png` |
| AI sheet | - | `public/assets/images/cats-transparent-ai/cats-ai-sheet.png` |

## Icon Policy

The first implementation used `lucide-react` SVG icons directly in React. SVG icons can be rendered with transparent backgrounds, so raster transparency processing was not needed for the live UI.

For asset inspection and handoff, a matching transparent PNG icon set was generated later with the built-in image generation workflow. The source image used a flat chroma-key background and was converted to alpha before being split into individual files.

| Icon | Destination | Intended use |
| --- | --- | --- |
| Icon sheet | `public/assets/icons/icons-sheet.png` | 2x3 transparent overview sheet for all generated icons. |
| Reservation | `public/assets/icons/reservation.png` | Calendar/check icon for booking CTAs or reservation panels. |
| Tea | `public/assets/icons/tea.png` | Tea/menu icon for drink and sweets areas. |
| Cat | `public/assets/icons/cat.png` | Cat/cast icon for resident cat sections. |
| Access | `public/assets/icons/access.png` | Map pin/route icon for access sections. |
| Lounge | `public/assets/icons/lounge.png` | Lounge chair/floor lamp icon for space or experience sections. |
| Quiet rules | `public/assets/icons/quiet-rules.png` | Quiet guidance icon for rules or first-visit notes. |

## Open Items

- The live React UI still uses `lucide-react` icons. The PNG icon set is available as handoff/inspection assets and can be wired into the UI if desired.
