# Shamil & Fathima Wedding Invitation

A responsive React + Vite wedding invitation website. Each page section is a separate component.

## Run locally

1. Install Node.js (20.19+ or 22.12+ recommended).
2. Extract this ZIP and open the folder in VS Code.
3. Open Terminal in the project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Customize the wedding

Edit only `src/data/wedding.js` for:
- Couple names
- Wedding date and Hijri date
- Nikah and reception timings
- Venue name and address
- Google Maps directions URL
- WhatsApp number
- Dress-code colours
- Image paths

Countdown date example: `2027-02-14T10:00:00+05:30`.

WhatsApp format: country code and phone number, digits only, e.g. `919876543210`.

## Add images

Put these images in `public/images/`:
- `wedding-background.jpg`
- `venue.jpg`

## Build for deployment

```bash
npm run build
```

The production files are generated in `dist/`. For Vercel, use `npm run build` and output directory `dist`.

## Notes

- RSVP opens WhatsApp with a prefilled message. It does not save responses to a database.
- The Google Maps embed uses the venue address. Add a real address in `wedding.js`.
- Replace sample names, dates and venue information before publishing.
