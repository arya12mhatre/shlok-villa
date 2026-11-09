# Shlok Villa website

Open `shlok-villa.html` (single file, everything embedded) to preview,
or upload the folder contents (index.html, css/, js/, images/, fonts/) to any static host.

## Editing
All property information lives in `js/config.js`: contact details, bedrooms, facilities,
gallery rows, driving times, reviews and booking links. Photos are in `images/`.
Nothing else needs to change for normal edits.

## Rebuilding the single file
After editing, run `python3 build.py`. It writes `dist/` and a fresh `shlok-villa.html`.

## Before publishing
- Set an absolute URL in the `og:image` meta tag in index.html once the site has a web address.
- Rates, capacity, check-in times and policies are not published anywhere verified, so none are shown.
