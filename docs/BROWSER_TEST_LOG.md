# Browser and performance verification

Tested 29 November 2026 on macOS (Node 24.12, Python 3.13.5).

| Browser | Version | Viewport | Result | Evidence |
|---|---|---|---|---|
| Chrome (Chromium) | Claude desktop browser pane + Google Chrome 158.0.8127.88 | 320×700, 375×812, 390×844, 768×1024, 1024×800, 1440×900 | PASS: full functional run (menu, skip link, all form states against the real API, overflow, network, console); zero console errors | `screenshots/chrome-*` |
| Firefox | Developer Edition 162.0 | Desktop window (~1383 px) | PASS (visual): live page renders correctly. Interaction and console **not tested** | `screenshots/firefox-desktop.jpg` |
| Safari | 26.6.2 | Desktop window (~1289 px) | PASS (visual): live page renders correctly. Interaction and console **not tested** | `screenshots/safari-desktop.jpg` |

## Local API

The supplied `local-api/server.py` was run unchanged. Port 8765 was already in
use on the test machine, so the same `Handler` class was served on
127.0.0.1:8766 and the dev site was pointed at it with
`VITE_REGISTRATION_API_URL`. Results: `/health` 200, valid fixture 201,
invalid email 422, malformed JSON 400. From the UI: POST 201 shown as
success, and the API stopped shown as the "couldn't reach" message.

## Performance (Lighthouse 12.2.1, mobile, live URL)

Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100.
LCP 1.3 s · TBT 0 ms · CLS 0. Simulated slow 4G and 4× CPU slowdown,
headless Chrome 158, 29 Nov 2026. Report: `lighthouse/mobile.report.html`.

## Not tested

- Physical phones (mobile widths used Chromium device emulation).
- Firefox/Safari form interaction and consoles (those browsers could only be
  viewed, not driven, in this environment).
