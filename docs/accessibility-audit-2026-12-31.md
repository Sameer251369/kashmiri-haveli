# Accessibility audit — The Kashmiri Haveli

Run with axe-core 4.11.1 against `http://localhost:5173/` at 1440 × 900, then re-run at 390 × 844 and with `prefers-reduced-motion: reduce` emulated.

## First pass — 2 violation types, 12 nodes

### aria-prohibited-attr (serious, 6 nodes)

`<span>` placeholders carried `aria-label` and `title` attributes. A generic span has no role, so `aria-label` is prohibited and its accessible name was being dropped.

**Fix:** removed `aria-label` from `<Placeholder />` and left the bracket sentence as the visible, readable text. The `title` stays as a hover aid.

### color-contrast (serious, 6 nodes)

| Element | Ratio | Change |
| --- | --- | --- |
| Placeholder bracket text at 65% walnut | 4.14 | 80% walnut + stronger dashed border |
| Pending dish meta line at 55% walnut | 3.46 | 75% walnut |
| Menu tab counts at 40–45% walnut | 2.33–2.64 | 70% walnut |
| Dietary legend at 55% walnut | 3.46 | 75% walnut |
| Row tag chips at 60% walnut | 3.98 | 80% walnut (veg) |
| Signature chip: chilli on chilli-pale | 4.45 | chilli-deep on chilli-pale |

While fixing those, every remaining low-opacity text token was raised to at least 70% walnut or 70% cream: menu item descriptions, the footer contact list and note, the mobile menu hours line, the lightbox counter, the hero address line and the visit panel labels.

## Second pass

**0 violations.** All best-practice checks pass: heading-one, heading order, landmarks, skip link, list semantics, definition lists, image alt, link and button names, nested interactive, meta viewport, duplicate ARIA ids, tabindex.

## Manual checks

- Tab through the page: skip link → navbar → hero actions → tabs → gallery thumbnails → lightbox controls → visit actions → footer.
- Menu tabs: Left/Right or Up/Down move selection and focus; Home/End jump to the ends.
- Lightbox: Escape closes, arrows navigate, focus returns to the thumbnail that opened it, background scroll is locked.
- Mobile menu sheet: Escape closes, focus is trapped and restored to the menu button.
- Reduced motion: no reveals, no parallax, no pinned kehwa scrub; the kehwa steps render as a static ordered list.
- Contrast of saffron on cream is fine for 1px rules and ornaments only — saffron is never used for small text.
