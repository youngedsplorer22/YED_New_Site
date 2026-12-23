# Young Edsplorer website

React website with a Node.js (Express) server.

## Try it on your computer
Needs Node.js 22.22 or newer (nodejs.org). In this folder:

    npm install
    npm run build
    npm start

Open http://localhost:3001. While editing, use `npm run dev` instead and open http://localhost:5173.

## Put it online
Choose a host that runs Node.js **and keeps files between restarts** (a VPS, or a service with a persistent disk). Enquiries are saved to a folder, so hosts without a disk would lose them.

1. Upload this folder, or connect it from GitHub
2. Build command: `npm ci --include=dev && npm run build`
3. Start command: `npm start`
4. Add the settings from `.env.example`. Point `DATA_DIR` at the persistent disk
5. Connect your domain and turn on HTTPS

There is also a `Dockerfile`; mount a volume at `/data`. Health check address: `/healthz`.

## Reading enquiries
`npm run inbox` lists every enquiry and contest entry. To get them by email too, fill in `SMTP_URL`, for example `smtps://user%40domain.com:password@smtp.host.com:465` (write @ in the user name as %40).

The data folder holds personal details, some about children. Keep it private and back it up.

## Changing things
- Words, journeys, workshops, quiz, contact details: `src/data.js`
- Photos: `public/photos/`. Each has a large file (`japan.webp`) and a 720px-wide one (`japan-720.webp`)
- Logo: `public/logo.png`
- Colours and layout: `src/styles.css`

Run `npm run build` and restart after a change.

Photo licences are listed in `public/photo-credits.txt`. Update it when you swap a photo.
