# Hammad Jameel: Portfolio

React + TypeScript + Vite + Tailwind CSS, with a lazy-loaded React Three Fiber hero scene, Framer Motion, React Hook Form and Zod.

## Install and run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into /dist
npm run preview    # serve the production build locally
```

Requires Node 18 or newer.

## Edit your content

Everything lives in **`src/data/content.ts`**: profile, headline, about text, skills, projects, the Lexora section, development journey, education and contact links.

- **Projects:** each project has `links: { project, github, demo }`. Leave a link out and its button does not appear. Add real URLs only when they exist.
- **Skills:** edit the `skills` arrays inside `skillGroups`.
- **Project status:** `status` controls the badge colour, `statusLabel` is the text shown.

## Add your profile photo and CV

- **Photo:** replace `public/profile.jpg` (a square or 4:5 image, about 900px wide, works best). Or change `profile.photo` in `content.ts`.
- **CV:** copy your PDF to `public/` (for example `public/Hammad_Jameel_CV.pdf`) and set `profile.cv` to `"/Hammad_Jameel_CV.pdf"`. The Download CV button is hidden until this is set, so there is never a broken link.
- **Social preview image:** replace `public/og-image.jpg` (1200x630).

## Contact form (Resend)

The form posts to `/api/contact`, a Vercel serverless function (`api/contact.ts`). Secrets stay on the server.

1. Create a free account at https://resend.com and make an API key.
2. In Vercel: Project Settings > Environment Variables, add:

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | your Resend key |
| `CONTACT_TO_EMAIL` | `gujjarhammad0145@gmail.com` |
| `CONTACT_FROM_EMAIL` | `Portfolio <onboarding@resend.dev>` for testing, or an address on your verified domain |

3. Redeploy. For local testing copy `.env.example` to `.env` and run `npx vercel dev` (plain `npm run dev` has no `/api` route).

If the function is missing or not configured, the form shows an error with a **mailto fallback** button that opens the visitor's email app with the message filled in.

Spam protection: hidden honeypot field, minimum fill time, input validation on client and server, and a per-IP rate limit.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository at https://vercel.com/new. Vite is detected automatically (build `npm run build`, output `dist`).
3. Add the environment variables above and deploy.

`vercel.json` routes unknown paths to the app, which shows the 404 page.

## Notes

- The 3D hero loads only on wide screens with WebGL, enough memory/CPU, no data-saver and no reduced-motion preference. Everywhere else a lightweight CSS orbit ring is shown.
- `prefers-reduced-motion` disables the 3D scene, parallax, custom cursor and entrance animations.
- Project preview images are drawn illustrations, labelled as such for screen readers, not screenshots.
