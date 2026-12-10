# Deploying NY Real Estate Exam Prep

This is a static Vite + React site. Any static host works (Vercel, Netlify, Cloudflare Pages, GitHub Pages).

## Build locally

```bash
npm ci            # install exact versions from package-lock.json
npm run check     # validate the question bank and answer balance
npm run build     # output goes to dist/
npm run preview   # serve dist/ at http://localhost:4173 to test
```

## Host settings

| Setting | Value |
|---|---|
| Framework preset | Vite |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | 18 or newer |

The access gate uses the browser's Web Crypto API, which only works over HTTPS (or `localhost`). All the hosts above serve HTTPS by default.

## Changing the access code

1. Run `npm run hash-code -- NEWCODE` (codes are case-insensitive).
2. Paste the printed hash into `ACCESS_CODE_HASH` at the top of `src/App.jsx`.
3. Rebuild and redeploy. Existing buyers will need the new code.

## Security note

The gate stops casual access and no longer exposes the code, but it still runs in the browser, so the course content is part of the downloaded bundle. For real protection (per-buyer codes, revoking access), move the check and content behind a server function, e.g. a Vercel/Netlify function that validates codes issued from Stripe checkout.
