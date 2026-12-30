# Luxe Wedding Invitation Website

A responsive, emerald-green and warm-ivory wedding invitation inspired by the reference image.

## Run it

1. Extract the ZIP file.
2. Open the `luxe-wedding-invitation` folder in VS Code.
3. Open `index.html` in a browser. The VS Code **Live Server** extension is optional but recommended.

No npm install or build step is needed.

## What is included

- A sealed envelope / letter opening animation on the first screen.
- A long, vertically scrollable wedding invitation after opening the letter.
- Countdown timer, event schedule, venue section, photo gallery lightbox, and RSVP dialog.
- Responsive mobile layout.

## Change the sample wedding details

Search in `index.html` and replace the demo content:

- `Aarav` and `Meera` — couple names.
- `20 June 2027` — wedding date.
- `The Grand Garden` and the address — venue details.
- Event names, times, and descriptions.
- The Unsplash image URLs — replace them with your own photo URLs or image paths.

In `script.js`, update `WEDDING_DATE` to the same date and time. Use the local timezone offset for your venue.

## RSVP note

The RSVP form is a front-end demo and stores entries in the visitor's browser using `localStorage`. It does **not** send responses to you. To collect real RSVPs from guests, connect the form to a backend or a form service.

## Images and fonts

The demo uses remotely hosted Unsplash images and Google Fonts, so an internet connection is needed to load those visual assets. You can replace them with your own local images.
