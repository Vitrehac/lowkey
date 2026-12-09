# Lowkey

Hackathon demo of a digital wellbeing app. Lowkey turns a smartphone into a simple phone for a set time: calls, messages, and maps stay, and social apps and AI assistants wait.

This repository is the PC simulation. The handset does not block apps on this computer, and it does not block a real phone.

## Setup

Install dependencies, then start the dev server:

```
npm install
npm run dev
```

Open the local address Vite prints. The layout is meant for a 1080p laptop. `npm run build` typechecks and writes `dist/`.

## Demo script

1. Read the line beside the phone: "PC simulation of the Lowkey Android app".
2. Under Duration, click `1 min`, then click `Start Lowkey`. The phone turns green. The clock is your local time. The big countdown is `end time minus now`.
3. Open Messages, open Mara, type a line, and click Send. The line stays in the thread. The screen says nothing was sent.
4. Go back to the Lowkey menu. Open Instagram. It says `Not now. Lowkey ends in H:MM:SS`, and the time is live.
5. Go back and open Instagram twice more within 12 seconds. A note covers the phone. Click Okay.
6. Press Emergency exit and release before the ring finishes. The ring clears and Lowkey stays on.
7. Refresh the page. Lowkey is still on, with the remaining time.
8. Hold Emergency exit until the ring completes. Click Keep going, hold again, then click End Lowkey. History lists the session as ended by emergency, with the real length.
9. Click `1 min` and `Start Lowkey` again. Wait until the countdown hits zero. The phone says "You stayed lowkey for 1 min" (or the real length, if it is not exact). History says ended by timer.
10. Optional: start another session, open Feed, and scroll steadily for about 20 seconds. Pausing for 2 seconds resets that timer. The cover asks if you want to go back.
11. Click Reset demo, then Clear demo. Storage is wiped and the phone returns to the start.

Panel edits (search, category, Allowed / Hidden / Blocked, Block all AI) apply on the next start. They do not change a session that is already running. Start stays disabled until that session ends.

## Known limitations

This does not block a real phone or any app on the computer. Messages, calls, maps, music, photos, and the assistant screens are examples kept in the browser tab. Refresh clears those. Sessions and history stay in `localStorage` under the key `lowkey` until you reset the demo. Maps are not a live map and not GPS. The quiet tone is off unless you turn it on, and it is only a soft oscillator in this tab.

## How this becomes a real Android app

A shipping Lowkey app would be a custom launcher: the home screen is the allowed list, and blocked apps stay visible but do not open.

Lock Task Mode can pin that launcher so Home and Recents do not leave it. Lock Task needs device-owner provisioning, which means a device that has been reset for that purpose. A consumer install cannot count on device owner, so that version falls back to the launcher plus overlays.

`UsageStatsManager` can tell the launcher which app is in the foreground, after the person grants the usage-access permission, so a blocked app can be sent back to Lowkey.

An `AccessibilityService` can watch window changes, but it is a poor lock: the service is limited, and Google Play policy restricts this kind of use. Do not make it the only mechanism.

A local `VPNService` can drop traffic to known AI domains. The domain list stays on the device. It should not inspect message contents.

Privacy for the real app matches the demo's intent: sessions, the allow list, and history stay on the device. The app does not read message contents or passwords.
