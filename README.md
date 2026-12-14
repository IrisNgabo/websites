# Kanyinya TSS – School Website

Website for **Kanyinya Technical Secondary School** (TVET, Kanyinya Sector, Nyarugenge, Kigali), built with **Next.js 16**, **Tailwind CSS 4** and TypeScript. It includes a built-in admin area so school staff can change the website's content without touching code.

## Pages

| Page | URL |
| --- | --- |
| Home | `/` |
| About (history, mission, vision, values, objectives, leadership) | `/about` |
| Programs & academics (BDC, FAD, AUT, facilities, approach) | `/programs` |
| Short courses | `/short-courses` |
| Admissions (steps, requirements, documents, fees, scholarships) | `/admissions` |
| School life (clubs, sports, events, facilities, gallery) | `/school-life` |
| News & events | `/news`, `/news/<article>` |
| FAQ | `/faq` |
| Alumni | `/alumni` |
| Contact (form, map, hours) | `/contact` |
| **Admin** | `/admin` (also linked as "Admin login" in the footer) |

## Running it

```bash
npm install
npm run dev          # development: http://localhost:3000
npm run build && npm start   # production
```

## Admin area

Go to **/admin** (or click **Admin login** at the bottom of any page).

* **Default login:** username `admin`, password `Kanyinya@2026`.
  **Change it immediately** under *Account & password*. The dashboard shows a warning until you do.
  You can also set `ADMIN_USERNAME` / `ADMIN_PASSWORD` as environment variables (see `.env.example`).
* Every section of the website can be edited: homepage, school details & logo, about & history, leadership, programs, admissions, short courses, school life, news, FAQs, alumni, contact details and social media.
* Photos and PDFs (logo, headteacher photo, program photos, fee structure…) can be uploaded directly. Large phone photos are resized automatically before upload.
* Lists (news, FAQs, clubs, staff, courses…) can be added, removed and re-ordered.
* **Restore original** puts a section back to the content this site launched with.
* Messages sent through the Contact page appear under **Messages**.
* Changes appear on the public website as soon as you click **Save changes**.

## Where the data lives

Everything the admin changes is stored in the `storage/` folder (or the folder set in `STORAGE_DIR`):

```
storage/
  content.json        # all website text
  uploads/            # uploaded photos and documents (served at /media/...)
  messages.json       # contact form messages
  admin.json          # admin username + hashed password
  session-secret.key  # key that signs login sessions
```

The launch content lives in `src/content/defaults.ts` and is used until an admin saves changes.

**Back up the `storage/` folder regularly.** It is git-ignored on purpose because it holds the admin password hash and visitor messages.

## Deploying

Because the admin saves files to disk, host the site on a server with a **persistent disk**, for example:

* a VPS (any Rwandan or international provider) running `npm run build && npm start` behind Nginx, with PM2 or systemd keeping it alive;
* Render, Railway or Fly.io **with a persistent volume** mounted and `STORAGE_DIR` pointing at it.

Serverless hosts with a read-only or temporary filesystem (such as Vercel or Netlify) will **not** keep admin changes. To host there, the storage layer (`src/lib/storage.ts` and the upload route) would need to move to a database and object storage.

Always serve the site over **HTTPS** in production. The admin login cookie is marked secure. For a local production test over plain http, set `INSECURE_COOKIES=true`.

## Design

Clean and minimal, in the school's own colours from its logo and uniforms: **navy blue** (`brand-*`, based on `#001e52`) and white, with a soft blue (`accent-*`) used only for small details such as labels and icons. You can change the colours in `src/app/globals.css`.

The school logo and photos in `public/images/` come from the previous website (kanyinyatss.rtb.ac.rw). Staff can replace any of them from the admin area.

## Project structure

```
src/
  app/(site)/          public pages
  app/admin/           login + admin panel
  app/api/admin/upload upload endpoint (admin only)
  app/media/           serves uploaded files
  components/site/     header, footer, contact form…
  components/admin/    admin editor
  content/             content types + launch content
  lib/                 storage, auth, server actions
  proxy.ts             protects /admin routes
```
