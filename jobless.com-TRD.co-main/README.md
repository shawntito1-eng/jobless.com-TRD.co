# JOBLESS.COM

Job board for Uganda: hourly, daily and permanent jobs, with a map, filters, a short application form and a demo employer page.
The site is plain HTML, CSS and JavaScript. Next.js serves it inside a React page, so it can be hosted (for example on Vercel) and a backend can be added later.

## Folder guide

```
jobless.com-TRD.co-main/
├── app/
│   ├── layout.js        Next.js root layout and page title / description
│   ├── page.js          Next.js page that shows the website
│   └── globals.css      Minimal styles for the Next.js wrapper
├── public/
│   └── legacy/          THE WEBSITE ITSELF (served at /legacy/index.html)
│       ├── index.html   Page structure
│       ├── styles.css   All styling and colour variables
│       ├── app.js       All behaviour: jobs, filters, apply form, employer demo, map
│       ├── images/      Website pictures (hero, about, employers) + README.txt
│       └── vendor/leaflet/  The map library (Leaflet), stored here so the map does not depend on an outside server
├── package.json
├── next.config.js
└── .gitignore
```

There is only ONE copy of the website files (in `public/legacy/`). Do not make a second copy elsewhere, or the two will drift apart.

## Run locally

1. Install Node.js (LTS).
2. Open a terminal in this folder.
3. `npm install`
4. `npm run dev`
5. Open `http://localhost:3000`

You can also open `public/legacy/index.html` straight from the folder to look at the design, but the street map will not load that way (map servers refuse pages opened from a file), so the map shows pins on a plain background. Use `npm run dev` or a real host to see the full map.

## Editing common details (all in `public/legacy/`)

- Colours: `:root` variables at the top of `styles.css`.
- Phone, WhatsApp, business email, place: the `SITE` object at the top of `app.js`. While `email` is empty, the email line stays hidden.
- Sample jobs: `SAMPLE_JOBS` in `app.js`. Each job can have `workType: 'part'` or `'full'`; jobs without it are guessed from pay type and hours.
- Categories and map places: `CATEGORIES` and `LOCATIONS` in `app.js`.
- Map pictures: `mapTiles` in the `SITE` object. The default is OpenStreetMap's free server, which is fine for testing but blocks busy or rule-breaking sites (grey "Access blocked" squares). Before launch, get a free key from a provider such as MapTiler, Stadia Maps or Thunderforest and paste its tile address there. If the free server blocks the page, the site switches to a plain map with pins and place names instead of showing error squares.
- Pictures: put your photo in `public/legacy/images/` and change the matching line of `images` in the `SITE` object in `app.js`. Details are in `public/legacy/images/README.txt`.

## Screen sizes (breakpoints)

The CSS is mobile first and uses three shared breakpoints: 480px (small phones), 700px (tablets) and 960px (desktop, where the full menu and two-column layouts appear).

## Demo limitations

Job posts, applications, saved jobs and profile details are stored in the visitor's own browser (localStorage). They are not shared between users and are not secure storage. The demo does not collect National ID numbers or ID photographs. Real accounts, shared applications, employer verification and ID checks need a secure backend, which is still to be added.

If you later want a full React rewrite, move one feature at a time from `public/legacy/app.js` into React components and keep the old version until the new one is tested.
