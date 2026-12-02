# Power Slide

Power Slide is a distillation of research I have conducted over the past year on youth skateboarders and the cross section of our political landscape they occupy.  This site aims to educate non-boarders on the structural sanctioning skateboarders face and the unique approaches to public space they take. Skateboarders serve as a guide for how as a civil body can reimagine community and architecture.

## About the Site

A seven-page static website: a central homepage and six content pages that all link to each other and back to the homepage. The design uses a solid black background with dark red, white, and orange accents, and marker/handwriting-style fonts.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The homepage, with the sticky header and the skateboard sketch |
| `page1.html` to `page6.html` | The six content pages |
| `style.css` | The shared stylesheet (colors, fonts, layout) |
| `script.js` | The back-to-top buttons (floating and footer) |
| `sketch.js` | The p5.js skateboard animation in the homepage header |
| `placeholder.svg` | Placeholder image shown on every page until replaced |

## How to View the Site

1. Keep all of the files above together in the **same folder**.
2. Double-click `index.html` to open it in your web browser.

File names must match exactly (all lowercase, no extra characters such as `style (1).css`), or the pages will not find their styles and scripts.

## Requirements

- A modern web browser
- An internet connection, because the site loads two things from the web:
  - Google Fonts (Permanent Marker and Patrick Hand), with a system handwriting font as a fallback if offline
  - The p5.js library, used for the skateboard animation on the homepage

## Filling in the Content

Each page has placeholder text to replace:

- **Site name:** Replace "Your Site Name" in the header, title, and footer of every page.
- **Headers and body text:** Edit the text inside the `<h1>`, `<h2>`, and `<p>` tags on each page.
- **Images:** Each page has one centered image. To change it, edit the `src="placeholder.svg"` line on that page to point to your own image file, and update the `alt` text to describe it.
- **Page names:** The navigation reads "Page 1" through "Page 6". Rename these in the nav bar of every page (and on the homepage cards) so they match.

## Customizing the Look

All colors and fonts are set at the top of `style.css`, in the `:root` section. Change the values there to restyle the whole site at once.

## Features

- Sticky header that stays visible while scrolling
- Navigation on every page linking to all other pages
- Back-to-top button that appears after scrolling, plus one in the footer
- Interactive skateboard on the homepage: hover or tap it to see a kickflip (hidden on small phone screens to keep the header compact)
