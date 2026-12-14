# Dheeraj Tupakula – Portfolio

Personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion** and **Lucide icons**.
The contact section has a button that opens a pre-addressed email to you.

## Run locally

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
```

## Edit your content

All text lives in **`lib/data.ts`** (name, summary, skills, experience, projects, education, contact details).
Add `github` and `linkedin` URLs there and the icons appear automatically.
Replace the resume at **`public/Dheeraj_Tupakula_Resume.pdf`** (keep the file name, or update `resume` in `lib/data.ts`).

## Contact section

No form or backend. The **Send me an email** button opens a new email to you (`mailto:`), and **Open in Gmail** opens the same
message in Gmail on the web. Change the address in **`lib/data.ts`** (`email`).

## Deploy
Push to GitHub and import the repo on <https://vercel.com>. Optionally set `NEXT_PUBLIC_SITE_URL` to your live domain for SEO and social previews.

## Project structure
```
app/            layout and page
components/     Navbar, Hero, About, Skills, Experience, Projects, Education, Contact, Footer
lib/data.ts     all site content
public/         resume PDF
```
