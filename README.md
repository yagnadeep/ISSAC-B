# ISSAC-B Official Website (Vercel-Ready)

Official multi-page static website for **ISSAC-B** (*International Strategic Surveillance & Advisory Council for Business*), completely operated, governed, and funded by **IDDASIA Security Services Pvt. Ltd.** (`iddasia.co.in`).

## Included Pages
- `index.html` — Flagship landing page with dual official logos (ISSAC-B × IDDASIA), global banner, 3 core member pillars (detective agencies, security agencies, loyal/lawful independent investigators), benefits, IDDASIA backing/funding dossier, official YouTube video embed, and quick FAQ preview.
- `membership.html` — Interactive Membership Fee & July 1st Pro-Rata Calculator, all 5 Code of Conduct classifications, onboarding steps, and welfare benefits.
- `apply.html` — Interactive 2-step Membership Application Form mirroring the official `iddasia.co.in` workflow, generating an Application Reference ID, downloadable `.txt` dossier, printable PDF view, and pre-filled Email / WhatsApp dispatch buttons.
- `governance.html` — Unified Code of Conduct & Rules (`IDDASIA/COC/2025`, Rev. 3.3), governance tiers, leadership, bylaws, dispute resolution, and Indian statutory jurisdiction.
- `faq.html` — Searchable accordion with all 10 official ISSAC-B FAQs plus membership fee & renewal FAQs.
- `contact.html` — Vadodara HQ details, direct phone/WhatsApp/email/accounts channels, verified corporate credentials (CIN, ISO 9001:2015, PSARA, AID0169), and inquiry dispatcher.

## Bundled Official Assets (`assets/images/`)
All official branding assets are bundled locally (optimized to ~820 KB total) so they never break from external hotlink changes:
- `issac-b-logo.png` — Official ISSAC-B circular emblem
- `iddasia-logo.png` — Official IDDASIA circular emblem
- `issac-b-banner.jpg` — Official ISSAC-B global banner
- `iddasia-hero-bg.jpg` — Optimized dark tactical world map hero background
- `issac-b-intel.jpg` — Optimized surveillance feature photograph

## Local Preview
```bash
python3 -m http.server 8000
```
Open `http://localhost:8000` in your browser.

## Deploy on Vercel (Zero Build Config!)
1. **Option A — GitHub / GitLab / Bitbucket**:
   - Push this folder to a repository.
   - Import the repo in [Vercel](https://vercel.com/new).
   - Framework Preset: **Other** (no build command or output directory needed; `vercel.json` handles clean URLs, caching, and security headers).
   - Click **Deploy**.
2. **Option B — Vercel CLI**:
   ```bash
   npx vercel --prod
   ```
3. **Option C — Drag & Drop**:
   - Upload this directory directly in Vercel Dashboard (or via CLI) — zero `node_modules` required!
