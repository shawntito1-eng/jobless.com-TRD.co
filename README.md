# JOBLESS.COM (MVP)

Simple two-role job and service website for Uganda:
- **Customer (needs work done):** Signs in with just their email, browses local service providers, and clicks a card to reveal the phone number and call directly.
- **Worker (wants work):** No CV needed. Registers with email, full name, location, price (**hourly, daily, or weekly**), phone number, and what they can do. Workers can also browse and call other service providers.

The site is plain HTML, CSS and JavaScript in `public/legacy/`, wrapped by Next.js so it can be hosted easily (for example on Vercel) and connected to a real backend later.

## Folder guide

```text
jobless.com-TRD.co/
├── app/
│   ├── layout.js          Next.js root layout and page title / description
│   ├── page.js            Next.js page that shows the website
│   └── globals.css        Minimal styles for the Next.js wrapper
├── public/
│   └── legacy/            THE WEBSITE ITSELF (served at /legacy/index.html)
│       ├── index.html     Page structure (Role Chooser, Sign In, Browse, Profile)
│       ├── styles.css     Responsive styling and colour variables
│       ├── app.js         All behaviour (roles, validation, filters, call modal)
│       └── images/        Website pictures
├── .gitignore
├── next.config.js
├── package.json
└── README.md
```

## Run locally

1. Install Node.js (LTS recommended).
2. Open a terminal in `jobless.com-TRD.co/`.
3. `npm install`
4. `npm run dev`
5. Open `http://localhost:3000`

## Editing common details (all in `public/legacy/`)

- **Colours:** `:root` variables at the top of `styles.css`.
- **Sample service providers:** `SAMPLE_PROVIDERS` in `app.js`. Each provider uses `rateType: 'hour'`, `'day'`, or `'week'`.
- **Categories & locations:** `CATEGORIES` and `LOCATIONS` in `app.js`.

## Demo MVP limitations

Sign-ins and registered worker profiles are stored only in the visitor's own browser (`localStorage`). Real accounts, email verification, and shared listings across different phones will need a real backend (such as Supabase or Firebase) in the next phase.
