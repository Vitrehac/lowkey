# Lowkey design

Two surfaces. The page is warm paper with a control column. The handset is a graphite object whose glass switches into a green monochrome screen. Sage and orange stay on the paper. Phosphor green stays inside the glass.

## Color

Hex values are the primitives. Components use the role tokens. Measured on the pair that actually renders.

### Panel

| Primitive | Hex | Role token | Job |
| --- | --- | --- | --- |
| paper | `#E7E3D7` | `--color-bg`, `--color-on-accent` | Page background, and the label on the sage button |
| ink | `#302E27` | `--color-text` | Text, the Hidden dash, focus outline |
| hairline | `#817D70` | `--color-border` | 1px dividers, input edges, the empty state box |
| sage | `#35563E` | `--color-accent-solid` | Start Lowkey fill, and the Allowed tick |
| warning | `#8C4A11` | `--color-warning` | The emergency sentence and the 5 second hold ring |
| graphite | `#4A4840` | `--color-handset` | The phone body only |

Sage fills the Start Lowkey button. The Allowed tick uses that same sage as a mark on the paper. Warning colors the hold ring and the single sentence under the button.

Ink on paper measures 10.59:1. Paper on sage measures 6.41:1, and sage on paper is the same pair. Warning on paper measures 5.27:1. Hairline on paper measures 3.21:1.

### Green display

One hue. Near-black ground, one text green, a dimmer step for metadata, and a lighter bar for the current row.

| Primitive | Hex | Role token | Job |
| --- | --- | --- | --- |
| lcd-ground | `#14180F` | `--lcd-bg`, `--lcd-on-select` | Screen background, and the label on the selected row |
| lcd-dim | `#909F7A` | `--lcd-muted` | Battery and other metadata |
| lcd-ink | `#C9D7B4` | `--lcd-text` | Clock, remaining time, menu labels, "Not now" |
| lcd-select | `#E2ECD3` | `--lcd-select` | Full-width bar behind the current row |

Lcd-ink on lcd-ground measures 11.88:1. Lcd-dim on lcd-ground measures 6.36:1. Lcd-ground on lcd-select measures 14.71:1.

The label on the selected row is lcd-ground. Lcd-ink on lcd-select sits near 1.24:1, so that pairing drops out.

## Type

Load the weights in the table, and load them in roman only.

```html
<link href="https://fonts.googleapis.com/css2?family=Pixelify+Sans&family=Schibsted+Grotesk:wght@400;500&family=Source+Serif+4:wght@400;600&display=swap" rel="stylesheet">
```

| Family | Stack | Weight | Job |
| --- | --- | --- | --- |
| Source Serif 4 | `"Source Serif 4", "Iowan Old Style", "Palatino Linotype", Palatino, serif` | 600, 400 | Day-summary title (600). Session history (400). |
| Schibsted Grotesk | `"Schibsted Grotesk", "Avenir Next", "Segoe UI", sans-serif` | 400, 500 | App rows (400). The word Lowkey, duration presets, Allowed / Hidden / Blocked, buttons, the simulation label (500). |
| Pixelify Sans | `"Pixelify Sans", ui-monospace, monospace` | 400 | The green display only. Menus, clock, remaining time, blocked line. |

Source Serif 4 is a text face for the record of the day. Schibsted Grotesk is the news grotesque for everything the person operates. Pixelify Sans is the pixel face on the glass. It does not appear on the paper.

Set `font-variant-numeric: tabular-nums` on the day-summary total, history times, duration presets, the status-bar clock, the green clock, and the remaining time (`1:42:10`). Leave numbers inside sentences proportional.

`text-align: start` on both surfaces. Body line-height is unitless `1.5`. Sizes below are `rem` so the browser font size still applies. Weights 100 to 300 are unused.

## Type scale

| Role | Size | Line-height | Weight | Face |
| --- | --- | --- | --- | --- |
| Day-summary title | `1.5rem` (24px) | 1.2 | 600 | Source Serif 4 |
| History | `1rem` (16px) | 1.5 | 400 | Source Serif 4 |
| Panel UI | `0.875rem` (14px) | 1.4 | 400 or 500 | Schibsted Grotesk |
| Simulation label | `0.8125rem` (13px) | 1.4 | 500 | Schibsted Grotesk |
| Phone menu | `1rem` (16px) | 1.3 | 400 | Pixelify Sans |
| Phone clock and remaining time | `1.5rem` (24px) | 1.1 | 400 | Pixelify Sans |

The phone has two sizes. Menu rows are 16px, and the clock and the remaining time share 24px, the jump a pixel face needs before the time reads as larger.

The day-summary title takes `letter-spacing: -0.01em`. Everything else stays at `0`. Use `text-wrap: balance` on that title only. History lines stay on one line.

The panel column is `26.25rem` (420px) with 24px padding, so a history line stays inside a short measure. The name "Lowkey" is panel UI, 14px, weight 500, set next to the mark. The day-summary title is the day itself, for example "Today, 0 min".

## Spacing

The panel steps on 8px.

| Token | Value | Use |
| --- | --- | --- |
| space-1 | 8px | Inside a group: app name and its Allowed / Hidden / Blocked control, and between menu rows on the glass |
| space-2 | 16px | Between groups, and the air between the clock and the first menu row |
| space-3 | 24px | Padding inside the panel column |
| gutter | 56px | Between the handset and the panel |

Group order in the column: day summary, app list, duration row, Start Lowkey. History of past sessions sits under Start, so the presets and the button stay in the first view on a 1080p laptop. A 1px hairline is used only where 16px of space still leaves two groups reading as one. The column and the glass share a top edge. Use `padding-inline` and `text-align: start`.

## Radius

| Surface | Radius |
| --- | --- |
| Handset | 32px |
| Glass | 20px, with a 12px bezel inside the 32px handset |
| Panel buttons, presets, the hold control | 4px |
| Menu rows and app rows | 0 |

Panel controls stay flat, with a 1px hairline or the sage fill on Start. The handset is the one shadowed object. Copy this shadow, and keep a transparent 1px border so forced-colors mode still draws an edge.

```css
.handset { border: 1px solid transparent; box-shadow: 0px 0px 0px 1px oklch(0 0 0 / 0.06), 0px 1px 2px -1px oklch(0 0 0 / 0.06), 0px 2px 4px 0px oklch(0 0 0 / 0.04); }
```

The handset is 390px wide. Panel icons are Lucide, 16px, `currentColor`, 1.5px stroke, beside 400-weight text. One library on the paper. Inside the glass, marks are filled pixels in lcd-ink, not Lucide outlines. Keyboard focus on the panel is a 2px ink outline, offset 2px. On the glass, the select bar is the focus.

## Motion

One staged transition: the glass switching into lowkey mode. 450ms, `ease-out` (`cubic-bezier(0, 0, 0.2, 1)`), opacity plus 8px of upward travel. The clock is readable when it settles. Name the properties. Do not use `transition-property: all`.

```css
.phone-screen { transition-property: opacity, transform; transition-duration: 450ms; transition-timing-function: ease-out; }
```

Under `prefers-reduced-motion: reduce`, drop the travel and keep the color change:

```css
@media (prefers-reduced-motion: reduce) { .phone-screen { transform: none; transition-property: opacity, background-color; } }
```

Start Lowkey presses to `scale(0.96)` over 150ms with `ease-out`. A disabled button does not scale. The press scale stays under reduced motion. Changing Allowed, Hidden, or Blocked, and hovering a row, updates color in 150ms with no entrance. The emergency hold draws a 2px warning stroke around its control for 5 seconds, linear. Releasing the pointer clears that stroke on the same frame. Leaving lowkey mode, including the completion screen, swaps back with no travel.

## Screens

The page is paper. On a 1080p laptop the graphite handset and the 420px column sit side by side, tops aligned, 56px apart. The column's starting edge holds the mark and the word Lowkey, then the serif day summary ("Today, 0 min"), then the app rows. Each row is the app name and one of Allowed, Hidden, or Blocked, with a sage tick, an ink dash, or an empty hairline box. Duration presets read 1 min, 5 min, 30 min, 1 h, and 2 h, tabular figures, hairline border, 4px radius. Start Lowkey is the sage button with paper text. Under it, one warning line reads "Hold for 5 seconds to end the session." The history is a serif list of past sessions, or the line "No sessions yet." The last line in the column is the 13px label "PC simulation of the Lowkey Android app." The column does not scroll the page when the glass scrolls.

Before Start, the glass is a dark handset home (`#121417`), not the paper of the page. Light type, example notification cards, and a grid of colored app tiles. The switch replaces that home with the green display. Lowkey home is left aligned, 16px from the glass edge. The clock and `1:42:10` are the 24px pair. After 16px of air, one column lists Messages, Dial pad, Contacts, Maps, and Other apps, 16px type, 8px between rows. The current row is an lcd-select bar with lcd-ground text. Battery uses lcd-dim. A blocked app keeps that menu and adds "Not now. Lowkey ends in 1:42:10." at 16px. When the timer ends, the same screen reads "Session over." and "Apps are available again.", then returns to the paper glass. The glass scrolls inside the handset (`overscroll-behavior: contain`). The page stays put.

## Sources

iA Writer (ia.net/writer) is the model for the column: type and a few controls, no card grid. The Light Phone (thelightphone.com) is the model for a short tool list on the phone and the session length chosen beside it. Schibsted Grotesk (Bakken & Bæck, Google Fonts) is the panel grotesque, and Pixelify Sans (Stefie Justprince, Google Fonts) is the screen face. The serif is Source Serif 4, used only for the day summary and the history.
