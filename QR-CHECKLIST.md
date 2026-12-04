# QR code — print guide + scan-test checklist

The live URL this QR points to:
**https://mitulgusain.github.io/zepto-galti-ledger/**

Two QR files are in `assets/`:
- `qr-code.png` — branded (navy code, yellow brand bar) — use on the newspaper ad and posters.
- `qr-code-plain.png` — pure black on white, highest contrast — the safest choice for newsprint.

Both are generated with high error correction, so they survive newsprint ink spread and partial coverage.

## Print rules
- **Minimum printed size: 3 cm × 3 cm** (30 mm). For a newspaper, 3.5–4 cm is safer.
- Keep a **white quiet zone** (empty margin) of at least 4 modules / ~6 mm around the QR on all sides — never let text or photos touch it.
- Print **black on the lightest part** of the page; avoid printing the QR across a photo or a fold/crease.
- Use the **plain version** if the ad is being photocopied or printed on low-quality newsprint.
- Don't resize below the minimum in the layout software — scale the PNG up proportionally, never stretch it.
- Add a short line under the QR, e.g. *"Scan to see the honest numbers."*

## Scan-test checklist (do this BEFORE sending to print)
1. Print a **test page at 100% scale** on the actual paper type (newsprint if possible) — not just on glossy office paper.
2. Scan with **at least 2–3 different phones** (one older Android, one recent iPhone, one mid-range Android) using the **default camera app** (not just a scanner app).
3. Test from **arm's length (~30 cm) and close (~10 cm)** — both should focus and open the link within ~1 second.
4. Test under the lighting people will actually see the ad in: indoor tube light, daylight, and dim evening light. If it fails in dim light, increase print size or use the plain version.
5. Confirm the phone opens **exactly** `https://mitulgusain.github.io/zepto-galti-ledger/` and the page loads fully (hero, charts) on mobile data — not just Wi-Fi.
6. Check the QR still scans after the page is **slightly crumpled or smudged** (newspapers get handled).
7. Have one person who has **never seen the ad** scan it without help — if they hesitate, add clearer instruction text under the QR.
8. After the final print run, **scan the QR on the actual printed newspaper** (not the test sheet) before distribution.

If any test fails: increase size, switch to `qr-code-plain.png`, or add more white margin — then re-test.
