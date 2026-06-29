# Big Boss Barbers Website

A polished static website for **Big Boss Barbers** in Albany, Auckland.

## Files included

- `index.html` - the website structure and SEO schema
- `styles.css` - responsive design and layout
- `script.js` - mobile menu, smooth interactions and open/closed status
- `assets/` - barber shop images used throughout the site

## How to preview locally

1. Download or unzip the project folder.
2. Open `index.html` in your browser.
3. Check the website on desktop and mobile width.

## How to upload to GitHub Pages

1. Create a new GitHub repository.
2. Upload these files and folders into the repository root:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `assets/`
   - `README.md`
3. In GitHub, go to **Settings**.
4. Open **Pages**.
5. Under **Build and deployment**, choose:
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/root**
6. Save the settings.
7. Wait a minute or two, then GitHub will show the live website link.

## Replacing photos

The website currently uses these image files:

- `assets/barber-1.jpg`
- `assets/barber-2.jpg`
- `assets/barber-3.jpg`
- `assets/barber-4.jpg`

To replace photos, keep the same file names and overwrite the images in the `assets` folder. This means you do not need to edit the HTML.

For best results, use clear landscape and portrait photos of the shop, barbers, chairs, mirrors, fades and finished cuts.

## Notes

- The phone number uses a clickable `tel:+6494141120` link.
- The map and direction buttons point to Google Maps for `1/287 Oteha Valley Road, Albany, Auckland 0632`.
- There is no fake booking form or backend. Customers are encouraged to call or get directions.
- The opening status is calculated in JavaScript using Pacific/Auckland time.
