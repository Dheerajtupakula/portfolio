# Dheeraj Tupakula – Portfolio

Personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion** and **Lucide icons**.
Contact form messages are saved as rows in a **Google Sheet in your Google Drive** and emailed to you.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
```

## Edit your content

All text lives in **`lib/data.ts`** (name, summary, skills, experience, projects, education, contact details).
Add `github` and `linkedin` URLs there and the icons appear automatically.
Replace the resume at **`public/Dheeraj_Tupakula_Resume.pdf`** (keep the file name, or update `resume` in `lib/data.ts`).

## Connect the contact form to Google Drive

Messages go: **Website form → `/api/contact` (server) → Google Apps Script → Google Sheet in your Drive** (+ email alert).

### 1. Create the Sheet

1. Open <https://sheets.new> while signed in to your Google account.
2. Name it `Portfolio Contacts`. It is saved in your Drive automatically.

### 2. Add the script

1. In the sheet: **Extensions → Apps Script**.
2. Delete the default code and paste everything from **`google-apps-script/Code.gs`**.
3. Change `SECRET` to a long random string (for example 30+ random letters and numbers). Keep it; you need it in step 4.
4. Click **Save**.

### 3. Deploy it as a web app

1. Click **Deploy → New deployment**, gear icon → **Web app**.
2. **Execute as:** _Me_. **Who has access:** _Anyone_.
3. Click **Deploy**, then **Authorize access** and approve (Google shows an "unverified app" warning for your own script: **Advanced → Go to project → Allow**).
4. Copy the **Web app URL** (ends in `/exec`).

### 4. Add the environment variables

| Name                               | Value                               |
| ---------------------------------- | ----------------------------------- |
| `NEXT_PUBLIC_GOOGLE_SCRIPT_URL`    | the Web app URL from step 3         |
| `NEXT_PUBLIC_GOOGLE_SCRIPT_SECRET` | the same string you put in `SECRET` |
| `NEXT_PUBLIC_SITE_URL`             | your live site URL                  |

- **Locally:** put them in `.env.local`.
- **On Vercel:** Project → Settings → Environment Variables, add all three, then **redeploy**.

### 5. Test

Submit the form on the site. A `Contacts` tab appears in your sheet with a new row (time, name, email, message), and an email arrives at the address set in `NOTIFY_EMAIL`.

### Troubleshooting

- **"Couldn't send right now"**: check the Vercel function logs. `not_configured` means the env variables are missing or you have not redeployed.
- **`unauthorized` in logs**: `SECRET` in `Code.gs` does not match `NEXT_PUBLIC_GOOGLE_SCRIPT_SECRET`.
- **Edited `Code.gs` and nothing changed**: Deploy → Manage deployments → edit (pencil) → Version: _New version_ → Deploy. The URL stays the same.
- Turn off email alerts by setting `NOTIFY_EMAIL = ""` in `Code.gs`.

## Deploy

Push to GitHub and import the repo on <https://vercel.com>. Add the environment variables above before the first deploy.

## Project structure

```
app/            layout, page, API route (app/api/contact)
components/     Navbar, Hero, About, Skills, Experience, Projects, Education, Contact, Footer
lib/data.ts     all site content
google-apps-script/Code.gs   script that writes to your Sheet
public/         resume PDF
```
