# Zepto Galti Ledger — The Honest Comeback

A mobile-first, single-page demo website for the marketing strategy concept **"Zepto Galti Ledger – The Honest Comeback"**: a transparent ledger where a store's service mistakes, their fixes and their improvement journey are visible to everyone.

Built to be deployed on **GitHub Pages** and opened by scanning a QR code on a newspaper-style advertisement.

> **Demo notice** — This is a student concept prototype. All stores, figures and complaints are simulated. Complaints submitted through the form are stored **only in your browser** (localStorage) and are never sent to any server, to Zepto, or to other visitors. No real personal or payment information is collected. Zepto is a trademark of Kiranakart Technologies Pvt. Ltd.; this educational showcase is not an official Zepto product.

---

## 1. What's inside

```
.
├── index.html        # the whole page (hero → stores → dashboard → charts → form → badge)
├── style.css         # all styling (mobile-first, Zepto purple/navy/yellow palette)
├── script.js         # store data, charts, form logic, localStorage, animations
├── assets/
│   ├── logo.svg      # brand mark
│   └── favicon.svg   # favicon (same mark)
└── README.md
```

**Tech:** HTML5 + CSS3 + vanilla JavaScript only. Chart.js and Lenis load from free CDNs. No backend, no build step, no API keys, no accounts.

## 2. Run it locally

Option A — just open it:

- Double-click `index.html`. Everything works from the file system.

Option B — serve it (recommended):

```bash
# any static server works, e.g.
python3 -m http.server 8000
# then open http://localhost:8000
```

## 3. Deploy to GitHub Pages

1. Create a new repository on GitHub (e.g. `zepto-galti-ledger`).
2. Upload these files (`index.html`, `style.css`, `script.js`, `assets/`, and this README) to the **main** branch — via the web uploader, GitHub Desktop, or:
   ```bash
   git init
   git add .
   git commit -m "Zepto Galti Ledger demo site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/zepto-galti-ledger.git
   git push -u origin main
   ```
3. In the repository, go to **Settings → Pages**.
4. Under **Build and deployment**, set:
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/ (root)**
   - Click **Save**.
5. Wait 1–2 minutes for the first build.

### Expected website URL

```
https://<your-username>.github.io/<repository-name>/
```

For example: `https://jane-doe.github.io/zepto-galti-ledger/`

All asset links in this project are **relative** (`./style.css`, `./assets/logo.svg`), so the site works even though GitHub Pages serves it from a subdirectory.

## 4. Generate the QR code

1. Copy your final deployed URL from step 5 above (never a localhost or preview URL).
2. Use any free QR generator — for example:
   - Chrome/Edge: open the URL → address-bar share icon → **Create QR Code**
   - or qr-code-generator.com / canva.com/qr-code-generator
3. Download the QR as PNG/SVG at high resolution (≥ 1000 px) for print.
4. **Test-print and scan it with two different phones before sending it to print.**

## 5. Customising the demo data

All store numbers, issue categories, breakdowns, the 30-day trend and the resolution log live in one obvious place: the `STORES` object at the top of `script.js`. Edit any store's numbers and the dashboards, charts, and Pakka badge update automatically.

## 6. Features

- Three illustrative demo stores with different simulated data
- Dashboard with 6 animated stat cards (orders, errors/1,000, reported, resolved, avg resolution time, improvement score)
- Horizontal bar chart of root causes + 30-day line chart (Chart.js)
- Public resolution log with status filters (Fixed / Under review / Received)
- Working demo complaint form with validation, a unique reference number, and a confirmation screen
- Reported counter + resolution log update live in the current browser session (localStorage)
- **Reset Demo** button (navbar, session card, and footer)
- "Pakka Store" recognition badge section
- DEMO MODE label + disclaimers, no login, mobile-first, QR-friendly
