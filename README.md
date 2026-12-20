# vercelappsahaniladri2001

Personal portfolio website of **Niladri Saha**: full-stack developer and M.Sc. Computer Science student at Åbo Akademi University, Turku.

- **Live:** https://niladrisaha2001.vercel.app (once deployed)
- **Stack:** [Astro](https://astro.build) 7 (static pages), Tailwind CSS 4, TypeScript, [Keystatic](https://keystatic.com) admin, hosted on Vercel.

## How it works

All content lives in `src/content/` as YAML and Markdoc files, and all PDFs and images live in `public/files/` and `public/images/`. Pages in `src/pages/` read that content at build time, so every public page is plain static HTML.

The private admin at `/keystatic` edits those same files. In production it signs in with GitHub and commits each save to this repository; Vercel then rebuilds the site in about a minute. Only GitHub users with write access to this repository can sign in.

| Content | Where |
| --- | --- |
| Profile, headline, story | `src/content/profile.yaml` |
| CV and cover letter | `src/content/documents.yaml`, `public/files/` |
| Projects (with case studies) | `src/content/projects/*.mdoc` |
| Experience, education | `src/content/experience/`, `src/content/education/` |
| Thesis, publications | `src/content/thesis.yaml`, `src/content/publications/` |
| Awards, activities, testimonials | `src/content/awards/`, `activities/`, `testimonials/` |
| Unlisted cover letters (`/letters/<name>`) | `src/content/letters/` |

The Publications page and its menu link appear automatically once the first publication is added.

## Run locally

```bash
npm install
npm run dev        # site at http://localhost:4321, admin at http://localhost:4321/keystatic
npm run check      # type check
npm run build      # production build
```

Locally the admin saves straight to the files on disk.

## Deploy (one-time setup)

1. Import this repository in [Vercel](https://vercel.com/new). Framework preset: Astro. Name the Vercel project `niladrisaha2001` to get the address `niladrisaha2001.vercel.app` (if you pick another name, update `site` in `astro.config.mjs` and the sitemap line in `public/robots.txt`).
2. Open `https://niladrisaha2001.vercel.app/keystatic` and follow Keystatic's "Create GitHub App" steps. It creates a GitHub App for this repository and shows the four environment variables listed in `.env.example`.
3. Add those variables in Vercel → Project → Settings → Environment Variables, then redeploy.

## Privacy

No cookies and no tracking. Personal identity codes, ID documents, transcripts and phone numbers are never published on the pages.
