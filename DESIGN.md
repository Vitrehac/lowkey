# Lowkey design

Two surfaces. The page is flat off-white with a control column. The handset is a dark plastic object. Before a session it is a noisy modern phone. During a session it is a Nokia 3310: a green LCD, pixel type, one menu item at a time, and a keypad under the screen.

## Color

### Panel

| Primitive | Hex | Role | Job |
| --- | --- | --- | --- |
| paper | `#F2F0E9` | page | Off-white page and panel |
| charcoal | `#1D1F1C` | ink, 1px borders | Text, borders, the modern handset edge |
| lcd | `#C7D3A0` | accent | Start Lowkey fill, the wordmark field |
| warning | `#E8622C` | emergency only | The hold ring and warning lines |

No purple, no blue gradients, no glass, no drop shadows on the panel. Radius on panel controls is 4px.

### LCD

Only these three colors inside the screen.

| Primitive | Hex | Job |
| --- | --- | --- |
| ground | `#C7D3A0` | LCD background |
| ink | `#263322` | Clock, menu name, softkeys, pixel icons, the inverted title bar text sits on this |
| mid | `#647455` | Date, empty status bars, blocked names |

The title bar inverts them: ink field, lcd text. A faint 3px pixel grid and a slight inner shadow use the ink color and stay inside the LCD. No other hue, gradient, or shadow on the screen.

The plastic body is `#2A2C28`. Keys are `#3A3D38` with a 1px charcoal edge. The call key label uses lcd green. Orange does not appear on the LCD. It is only the emergency hold ring on the body.

## Type

Self-hosted.

| Family | Job |
| --- | --- |
| Nokia Cellphone FC (Zeh Fernando, freeware, redistribute, do not sell) | LCD and the panel wordmark. Sizes 16, 24, and 32 only. |
| Silkscreen | Fallback if the Nokia file fails to load |
| Space Grotesk | Panel UI and the modern phone |
| IBM Plex Mono | Numbers: durations, history, badges, the status clock |

Nokia Cellphone FC is in `public/fonts/nokiafc22.ttf` with the author's readme beside it. Render it at whole pixels. On the LCD: `-webkit-font-smoothing: none`, `font-smooth: never`, `image-rendering: pixelated`. No anti-aliasing.

The wordmark is the lowercase word `lowkey` in the pixel font, ink `#263322` on lcd `#C7D3A0`.

## The two phones

### Before

A dark modern slab, radius on the body only, bright app icons, notification badges on Instagram, TikTok, YouTube, ChatGPT, and Claude, and a notification stack. No heading on the glass that calls the data an example. That label stays on the panel.

### During

Standby: signal bars on the left, battery bars on the right, a 32px clock, the date, and `LOWKEY 00:24:13` from `endAt - now`. Softkeys: Not now, Menu, Names.

Menu: one allowed app per screen. A 64px 1-bit icon drawn as SVG rects on a 16×16 grid, the name, and a counter like `2/9`. Hidden apps are absent. Arrows and the keypad move the item. Enter or OK opens it. Esc or End goes back and does not end the session from standby.

Blocked apps are a separate one-item screen reached from Not now. Opening one shows a pixel lock, `Not now.`, `{Name} can wait. Your friends are here.`, and the live `LOWKEY` time.

The body under the LCD has a navigation key, call, end, and a 3×4 pad. Flat plastic. No 3D model.

Start plays a flicker and a short pixel boot, under 1.5s. `prefers-reduced-motion` cuts straight to the LCD.

## Copy

Short and dry. Start Lowkey. Not now. Back in 24 min. Hold for 5 seconds to end the session. The last panel line stays `PC simulation of the Lowkey Android app`.
