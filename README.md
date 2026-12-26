# Era Survivor — Official Website & Legal Portal

Static website for **Era Survivor** (`com.casefilea.erasurvivor`) by **Case File A**, served at **`https://erasurvivor.casefilea.com`**.

## Contents
- `index.html` — Bilingual (`EN` / `ID`) landing page & interactive combo/era showcase
- `privacy/index.html` — Google Play Store & GDPR/UMP compliant Privacy Policy (`EN` / `ID`) + Data Safety quick table
- `app-ads.txt` — AdMob authorized seller record (`pub-8784093245975559`)
- `CNAME` — Custom domain (`erasurvivor.casefilea.com`)
- `robots.txt` & `sitemap.xml` — Search engine indexing rules
- `404.html` — Matching dark-obsidian error page
- `.github/workflows/deploy-pages.yml` — Optional GitHub Pages deployment workflow

---

## Important AdMob `app-ads.txt` Reminder / Pengingat Penting AdMob

> **CRITICAL / WAJIB:**
> Google AdMob crawls `app-ads.txt` from the **root developer website domain** listed on Google Play (`https://casefilea.com/app-ads.txt`), **NOT** only from a subdomain!
>
> **EN:** In addition to keeping `app-ads.txt` here at `https://erasurvivor.casefilea.com/app-ads.txt`, **also place an identical copy at `https://casefilea.com/app-ads.txt`** (for example in `port-0/public/app-ads.txt` before deploying `casefilea.com`).
>
> **ID:** Selain menyimpan `app-ads.txt` di `https://erasurvivor.casefilea.com/app-ads.txt`, **wajib juga menaruh salinan identik di domain utama `https://casefilea.com/app-ads.txt`** (misalnya di `port-0/public/app-ads.txt` lalu redeploy `casefilea.com`) agar crawler AdMob memverifikasi Publisher ID Anda dengan sukses.

Exact content:
```text
google.com, pub-8784093245975559, DIRECT, f08c47fec0942fa0
```

---

## Deployment — Option 1: Cloudflare Pages (Recommended)

Zero build step and instant automatic SSL for `erasurvivor.casefilea.com`.

1. **EN:** Push this repository to GitHub (`Return-nol/era-survivor-web`).
   **ID:** Push repositori ini ke GitHub (`Return-nol/era-survivor-web`).
2. Open **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Select `Return-nol/era-survivor-web` and use:
   - **Framework preset:** `None`
   - **Build command:** *(leave blank)*
   - **Build output directory:** `/` *(or `.`)*
4. Deploy. Once live, open **Custom domains → Set up a custom domain** and enter:
   ```text
   erasurvivor.casefilea.com
   ```
5. Cloudflare will automatically add the `CNAME` DNS record and provision TLS/SSL.

---

## Deployment — Option 2: GitHub Pages (Alternative)

An optional workflow is already included at `.github/workflows/deploy-pages.yml`.

1. On GitHub, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
2. Push to `main` (or run the workflow manually from the **Actions** tab).
3. In your DNS provider (Cloudflare DNS for `casefilea.com`), add:
   - **Type:** `CNAME`
   - **Name:** `erasurvivor`
   - **Target:** `return-nol.github.io`
   - **Proxy status:** DNS only (first time, for GitHub cert issuance) or Full (strict) SSL once active.
4. Confirm **Enforce HTTPS** is enabled in **Settings → Pages** (`CNAME` file is already committed).

---

## Google Play Console URLs
- **Privacy Policy URL:** `https://erasurvivor.casefilea.com/privacy/`
- **Developer Website:** `https://casefilea.com/` (or `https://erasurvivor.casefilea.com/` — ensure `app-ads.txt` is reachable at the **root domain** of whichever domain you list in Play Console!)
- **Support Email:** `support@casefilea.com`
