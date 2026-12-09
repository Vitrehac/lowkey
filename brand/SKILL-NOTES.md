# LOWKEY craft notes

For the people building the demo. Five visual-craft skills are installed. Font names and final hex values belong in the brand files. These notes say how the two surfaces should behave: a calm editorial desktop panel beside a retro green feature-phone screen.

## Installed skills

- **better-typography** — `C:\Users\rehac\.agents\skills\better-typography\SKILL.md` — Sets the type scale, line-height, measure, wrapping, and tabular figures so durations and menu rows stay steady.
- **better-colors** — `C:\Users\rehac\.agents\skills\better-colors\SKILL.md` — Builds ramps by role (page, text, accent, warning) and checks the pair that actually renders, so sage and phosphor green each keep one job.
- **better-layout** — `C:\Users\rehac\.agents\skills\better-layout\SKILL.md` — Groups with space, aligns to shared edges, and keeps the panel column and the phone screen from fighting when the window changes size.
- **better-motion** — `C:\Users\rehac\.agents\skills\better-motion\SKILL.md` — Gives durations, easings, press scale, and travel distance so the switch into lowkey mode is the one motion people remember.
- **better-ui** — `C:\Users\rehac\.agents\skills\better-ui\SKILL.md` — Sets radius, optical alignment, shadows, and icon stroke so the handset looks like an object and the panel controls stay flat.

## Eight rules for this demo

1. **Panel type.** Use two families on the desktop panel: a text serif for the day-summary title and the session history, and one grotesque sans for app rows, duration presets, and buttons. Body copy is 16px with a unitless line-height of 1.5, held to 60–68 characters. Labels and the allowed / hidden / blocked control are 14px at weight 400 or 500. Weights 100–300 stay off this surface. Load only the weights the UI actually uses.

2. **Phone type.** Lowkey mode uses one pixel or bitmap face, separate from both panel families. Menu rows are a single size, left aligned (`text-align: start`). The home-screen clock and the remaining time (`1:42:10`) are one step larger. Those figures, and the panel’s `2 h 15 min` / `1 h 40 min` / `55 min`, use `font-variant-numeric: tabular-nums` so digits keep a constant width.

3. **Spacing.** The panel steps on 8px. Inside a group (an app name and its three-state control) the gap is 8px. Between groups (day summary, app list, duration row, Start) the gap is 16px or more. A 1px hairline appears only where that extra space still leaves two groups reading as one. The panel column is about 360–420px wide with 24px of padding and one shared left edge. Lowkey menus are one column, 8px between rows, with 16px of air above the list under the clock.

4. **Panel color roles.** Warm off-white is the page. Deep charcoal is text. A lighter hairline token draws dividers and input edges. Muted sage is the accent: it fills the Start Lowkey button, and that button is the only sage fill on the view. Allowed, hidden, and blocked are a word plus a mark (sage tick, charcoal dash, empty box) on the same neutral row. Muted orange is the warning role: the emergency-hold ring and a single warning line. Components use role tokens (`--color-text`, `--color-accent-solid`, `--color-warning`) that point at primitives.

5. **Phone color roles.** The lowkey LCD is one muted green on a near-black field: menus, clock, “Not now”, and the cooldown. A slightly dimmer green step is metadata such as battery. Phosphor green stays inside the glass. Sage and orange stay on the panel. Smartphone mode, before Start, may show ordinary app color; the switch into lowkey replaces that screen with the green display.

6. **Surfaces.** The handset is the one shadowed object: about 390px wide on a 1080p laptop, corner radius near 32px, status bar with time and battery in normal mode. Panel buttons are flat, 1px hairline or a sage fill, radius 2–4px, with no drop shadow. Where a control sits inside a padded row, the outer radius equals the inner radius plus the padding. Panel icons are Lucide, `currentColor`, 1.5px stroke beside 400-weight text. Inside the LCD, marks are filled pixels in the same green.

7. **Motion.** The normal-to-lowkey display change is the staged motion: 450ms, ease-out, opacity plus at most 8px of travel, clock readable when it settles. Start presses to scale 0.96 over 150ms with ease-out and bounce 0. Changing allowed / hidden / blocked, and hovering a row, updates color in 150ms or less, with no entrance animation. The emergency exit is a 5-second linear stroke around the control; releasing the pointer clears that stroke on the same frame. Under `prefers-reduced-motion`, the display still changes color and the travel drops out.

8. **The pair.** The page is the warm paper, with the phone and the panel side by side and a 48–64px gutter. The phone screen scrolls inside the glass (`overscroll-behavior: contain`); the page behind it stays put. Duration presets (1, 5, 30 min, 1 h, 2 h) and Start stay in the first view on a 1080p laptop. Lowkey home is a vertical list under the large clock: Messages, dial pad, Contacts, Maps, then one “Other apps” row. A blocked app that still appears uses that same menu type and adds “Not now. Lowkey ends in …” at body size.
