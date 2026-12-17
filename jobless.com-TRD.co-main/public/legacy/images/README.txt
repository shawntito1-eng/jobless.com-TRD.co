PICTURES FOR THE WEBSITE (these are put here by the person who runs the site, not by visitors)

This folder must stay NEXT TO index.html. It already contains three drawings in the site colours
so the page looks finished: hero.svg, about.svg, employers.svg.

TO USE YOUR OWN PHOTOS
1. Put the photo in this folder (jpg, jpeg, png, webp or svg).
2. Open app.js, find the SITE settings at the top and change the matching line, for example:
     images: {hero: 'images/hero.jpg', about: 'images/about.png', employers: 'images/employers.webp'},

Where each picture appears and its best shape:
  hero       big picture at the top of the home page (tall, shape 4:5, e.g. 1000 x 1250 px)
  about      the "Built for Uganda" picture (shape 4:3, e.g. 1200 x 900 px)
  employers  the picture next to "Need workers?" (shape 4:3, e.g. 1200 x 900 px)

If a file name is wrong, the page shows a dashed box with the picture's name instead (and one message in the browser console).
Keep each photo under about 300 KB so the site loads fast on mobile data.
