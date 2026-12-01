# Veniso — veniso.co.uk

Static website built with [Astro](https://astro.build). Fast, mobile-first, zero framework JavaScript.

## Run it locally

```powershell
npm install      # first time only
npm run dev      # http://localhost:4321 — live-reloads as you edit
npm run build    # builds the final site into /dist
npm run preview  # preview the built site
```

## Things to edit

| What | Where |
| --- | --- |
| Email, Formspree ID, areas served | `src/config.ts` |
| Accent colour & design tokens | top of `src/styles/global.css` (`--accent`) |
| Home page copy | `src/pages/index.astro` |
| Services, prices, FAQ | `src/pages/services.astro` (`services` and `faqs` lists) |
| Demo sites (café, plumber, salon) | `src/pages/work/cafe.astro`, `trades.astro`, `salon.astro` (each has its own content and styles; shared banner in `src/layouts/DemoLayout.astro`) |
| Portfolio cards | `src/data/demos.ts` (names, one-line descriptions); screenshots in `src/assets/demos/screens/` |

## 1. Set up Formspree

1. Sign up at https://formspree.io and create a new form (point it at the inbox you want enquiries sent to).
2. Copy the form ID — the part after `/f/` in the endpoint, e.g. `xyzabcd`.
3. Paste it into `formspreeId` in `src/config.ts`.
4. Once the site is live, submit a test enquiry. Formspree asks you to confirm the first one.

## 2. Push to GitHub

1. Create an empty repository at https://github.com/new (e.g. `veniso-site`). Don't add a README or .gitignore.
2. In this folder:

```powershell
git init
git add .
git commit -m "Initial Veniso website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/veniso-site.git
git push -u origin main
```

## 3. Deploy on Cloudflare Pages

1. Log in at https://dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** tab → **Connect to Git**.
2. Authorise GitHub and pick the `veniso-site` repo.
3. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
4. **Save and Deploy**. You'll get a `veniso-site.pages.dev` URL in about a minute.

From now on, every `git push` to `main` redeploys automatically.

## 4. Connect veniso.co.uk

**a) Move the domain's DNS to Cloudflare (if it isn't already)**
1. Cloudflare dashboard → **Add a domain** → enter `veniso.co.uk` → Free plan.
2. Cloudflare shows two nameservers. At your registrar (where you bought the domain), replace the existing nameservers with those two.
3. Wait for the "Active" email (minutes to a few hours).
   > If you have email on the domain (e.g. Google Workspace / Microsoft 365), check Cloudflare imported your MX records before switching.

**b) Attach the domain to the site**
1. **Workers & Pages** → your project → **Custom domains** → **Set up a custom domain** → `veniso.co.uk` → Activate.
2. Repeat for `www.veniso.co.uk`.
3. Cloudflare creates the DNS records and SSL certificate automatically.

**c) Redirect www → veniso.co.uk** (so Google sees one version)
- Domain → **Rules** → **Redirect Rules** → create from the template "Redirect from WWW to root", status 301.

## 5. After launch

- Add the site to [Google Search Console](https://search.google.com/search-console) and submit `https://veniso.co.uk/sitemap-index.xml`.
- Link the site from your Google Business Profile.
