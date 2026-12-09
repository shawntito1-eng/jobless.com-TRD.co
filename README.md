# JOBLESS.COM — separated source files

This project preserves the uploaded JOBLESS.COM website's existing design and browser-side behaviour while separating its original HTML, CSS and JavaScript into dedicated files.

## Folder guide

- `legacy/index.html` — original page structure (HTML).
- `legacy/styles.css` — all original website styling and colour variables.
- `legacy/app.js` — original browser-side features: sample jobs, filters, localStorage demo, application form, employer demo, map and WhatsApp links.
- `public/legacy/` — same three files copied into Next.js's public folder so the original page can be served unchanged.
- `app/page.js` — Next.js React page that displays the unchanged original website.
- `app/layout.js` — Next.js root layout and page metadata.
- `app/globals.css` — minimal styles for the Next.js wrapper.
- `public/images/` — put `hero.jpg`, `about.jpg`, and `employers.jpg` in `public/legacy/images/` (for the Next.js version) or `legacy/images/` (when opening the legacy HTML directly).

## Run locally

1. Install Node.js (LTS).
2. Open a terminal in this project folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open `http://localhost:3000`.

## Important architecture note

The uploaded website was written as plain HTML, CSS and JavaScript, not as React components. To keep its current appearance and behaviour unchanged, this version keeps that original site intact and serves it inside a Next.js React page using an iframe. This is a compatibility bridge, not a full React rewrite. The actual site logic remains easy to find in `legacy/app.js`.

If you later want a full React/Next.js migration, move one feature at a time from `legacy/app.js` into React components and replace direct DOM updates with React state. Do not delete the legacy version until the new version has been tested.

## Editing common details

- Colours: edit the `:root` variables near the top of `legacy/styles.css`.
- Phone and WhatsApp: edit the `SITE` object near the top of `legacy/app.js`.
- Sample jobs: edit `SAMPLE_JOBS` in `legacy/app.js`.
- Categories and locations: edit `CATEGORIES` and `LOCATIONS` in `legacy/app.js`.
- Images: place image files in `public/images/` using the filenames expected by the original HTML (`hero.jpg`, `about.jpg`, `employers.jpg`).

## Demo limitations

Job posts, applications, saved jobs and profile details are stored in the current browser using localStorage. They are not shared with other users and are not secure multi-user storage. The demo deliberately does not collect National ID numbers or ID photographs. Real accounts, employer verification, National ID checks and shared applications require a secure backend.
