# Lowkey live demo (2 minutes)

Aligned with README “Demo script” and build brief section 4.  
**Frame line (say once at the start):** “PC simulation of the Lowkey Android app. It does not block this computer.”

**Prep (30 s before judges):** `npm run dev`, hard refresh, Reset demo + Clear demo if leftover state, duration presets visible, phone in normal (noisy) mode.

## Click path

| Time | Click / look | Say |
| --- | --- | --- |
| 0:00-0:10 | Point at the simulation label beside the phone. Point at noisy home + badges / notification stack. | “This is the before. Same kind of phone that ate the afternoon.” |
| 0:10-0:20 | Point at panel day summary (example usage). Optional: flash Allowed / Hidden / Blocked on one social and one AI row. Do not reconfigure the whole list. | “Example day. Calls stay useful. Social and AI are already set to wait.” |
| 0:20-0:35 | Click `1 min`. Click **Start Lowkey**. Wait for the LCD transition. | “One minute for the demo. Start Lowkey.” Pause until green LCD is readable. |
| 0:35-0:55 | Open **Messages**, then Mara, type a short line, click **Send**. | “Messages still work. The line stays here. Nothing leaves this tab.” **verify live** |
| 0:55-1:05 | Back to menu. Open **Maps** (or Contacts / dial pad if Maps is slow). | “Maps stay. The useful phone is still a phone.” |
| 1:05-1:20 | Open **Instagram** (or another blocked app). | “Not now. Countdown is live.” Confirm time is ticking. **verify live** |
| 1:20-1:35 | Open the same blocked app two more times within ~12 s. Click **Okay** on the cover if it appears. | “Three tries close together. Gentle hold, then back.” **verify live** |
| 1:35-1:45 | Press **Emergency exit**, release before the ring finishes. | “Release early. Session stays on.” **verify live** |
| 1:45-2:00 | Hold **Emergency exit** until the ring completes. Click **Keep going** once if you need to show confirm, then hold again and click **End Lowkey**. Point at history. | “Hold through, confirm, done. History says emergency, with the real length.” **verify live** |

**Optional if you have 15 s left:** Start `1 min` again, wait for timer zero, show “You stayed lowkey for …” and history `ended by timer`. Or start, open Feed, scroll ~20 s for the scroll cover. Both are **verify live**.

**After the room:** Reset demo, then Clear demo so the next judge starts clean.

## What the judge should feel after 2 minutes

1. Before is not during (noisy phone becomes a basic phone).
2. Useful apps still open.
3. Blocked apps wait, with a live timer.
4. Leaving takes intent (hold + confirm), not a casual back button.
5. This is a simulation of a future Android launcher flow, not device lockdown on the laptop.

## Flaky / verify-live checklist

Mark pass/fail in rehearsal. Skip a failed beat rather than apologize twice.

| Beat | Risk | If it fails |
| --- | --- | --- |
| Start to LCD transition | Transition cut short / wrong mode | Refresh, Reset demo, retry once. Else show deck before/after. |
| Messages send | Thread does not keep the line | Say “simulated thread,” move to blocked app. |
| Blocked “Not now” + live time | Stale or missing countdown | Point at panel “Back in …” if present, continue. |
| Triple-open intervention | Window / timing off | Narrate the rule, skip Okay. |
| Emergency release-cancel | Ring does not clear | Do not fight it. Go straight to full hold. |
| Emergency end + history | History row missing | Point at completion UI only. |
| Refresh mid-session | Session drops | Do not demo refresh unless it passed once today. |
| Timer completion | Wrong copy / no history | Optional beat. Skip under time pressure. |
| Feed scroll intervention | Needs steady scroll ~20 s | Optional only. Easy to waste the clock. |

## Backup if live demo fails

1. One sentence: “I’ll walk the intended path on stills.”
2. Use deck slides (before, Start, Not now, Android path) or any `docs/` screenshots.
3. Same story order as the table above. No new features.
4. Close: “Lowkey turns your phone into a basic phone for a length you pick, then gives it back.”
