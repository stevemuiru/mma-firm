# Muri Mbugua & Associates: Website

The website for **Muri Mbugua & Associates**, a law firm based on Moi Avenue, Bungoma, Kenya. It is a single-page site that presents the firm's practice areas, its principal counsel and its contact details, and lets visitors send a consultation enquiry.

> **Status:** Frontend complete. The enquiry form is wired to a backend endpoint that is **not built yet** (see [Backend](#backend-planned)). Until then, submitting the form shows an error message instead of a confirmation.

## Tech stack

- [React](https://react.dev/) (JavaScript) built with [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/) v4, using the `@tailwindcss/vite` plugin
- [lucide-react](https://lucide.dev/) for icons
- Fonts: Cormorant Garamond (headings) and Plus Jakarta Sans (body), loaded from Google Fonts
- Deployment target: [Vercel](https://vercel.com/)

## Getting started

**Requirements:** a current LTS version of [Node.js](https://nodejs.org/) and npm.

```bash
# 1. Clone the repository
git clone https://github.com/stevemuiru/mma-firm.git
cd mma-firm

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Vite prints a local address (usually `http://localhost:5173`). Changes you save appear in the browser automatically.

### Scripts

| Command           | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Starts the development server                  |
| `npm run build`   | Creates an optimised production build in `dist/` |
| `npm run preview` | Serves the production build locally            |
| `npm run lint`    | Checks the code with ESLint                    |

## Project structure

```
mma-firm/
├── index.html              # Page shell and Google Fonts links
├── vite.config.js          # Vite config (React + Tailwind plugins)
└── src/
    ├── main.jsx            # App entry point
    ├── App.jsx             # Page layout: all sections in order
    ├── index.css           # Tailwind import and theme (colours, fonts)
    ├── assets/images/      # Photos used on the site
    ├── data/
    │   └── firmData.js     # Practice areas, attorney and contact details
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── PracticeAreas.jsx
        ├── AboutFirm.jsx
        ├── Attorney.jsx
        ├── Contact.jsx
        └── Footer.jsx
```

### Page sections

| Component       | Section id        | Purpose                                              |
| --------------- | ----------------- | ---------------------------------------------------- |
| `Navbar`        | none (fixed bar)  | Brand, anchor links and consultation button          |
| `Hero`          | none              | Headline, summary and key figures                    |
| `PracticeAreas` | `#practice-areas` | Selectable list of practice areas with a detail card |
| `AboutFirm`     | `#firm`           | The firm's background and working principles         |
| `Attorney`      | `#attorney`       | Principal counsel profile and contact options        |
| `Contact`       | `#contact`        | Enquiry form and office details                      |
| `Footer`        | none              | Links, contact details and disclosures               |

Navigation uses plain anchor links (`#section-id`), so there is no router. If you rename a section id, update the links that point to it in `Navbar.jsx`, `Hero.jsx` and `Footer.jsx`.

## Editing content

Most of the firm's information lives in one file, **`src/data/firmData.js`**, so it is written once and reused wherever it appears:

- `PRACTICE_AREAS`: the practice list. It feeds the practice section, the contact form's dropdown and the footer links.
- `ATTORNEY`: name, title, qualifications, bio, email and phone for the attorney profile.
- `FIRM_CONTACT`: address, phone, email and chambers hours for the contact section and footer.

To add a practice area, copy an existing object in `PRACTICE_AREAS`, give it a unique `id`, and renumber the `number` fields. It will appear everywhere the list is used.

Content that appears in only one place, such as the hero headline and the "About" text, is written directly in its component.

### Images

Photos live in `src/assets/images/` and are imported in components or in `firmData.js`. Compress large photos before adding them, since big files slow the page down.

### Colours and fonts

The palette and fonts are defined once in the `@theme` block in `src/index.css` (for example `gold-500`, `navy-900`, `ivory`, `font-serif`). Tailwind turns each one into utility classes such as `bg-gold-500` and `text-navy-900`, so changing the brand colour is a one-line edit.

## Environment variables

The contact form posts to the backend at the address in `VITE_API_URL`. If it is not set, the code falls back to `http://localhost:3000`.

Create a `.env` file in the project root for local development:

```
VITE_API_URL=http://localhost:3000
```

On Vercel, set `VITE_API_URL` in **Project Settings → Environment Variables** to the deployed backend's address. Vite only exposes variables that begin with `VITE_`, and anything with that prefix is visible in the browser, so never put secrets in it.

## Backend (planned)

The contact form sends a `POST` request to `/api/enquiries` with this JSON body:

```json
{
  "fullName": "string",
  "email": "string",
  "phone": "string (optional)",
  "organization": "string (optional)",
  "practiceArea": "string",
  "matterDescription": "string"
}
```

The planned backend is a small Express API that validates the request and emails the enquiry to the firm. The form only shows a success message when the server responds with a success status, and shows an error with instructions to call or email otherwise.

## Deployment

1. Push the repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository. Vercel detects Vite automatically.
3. Add the `VITE_API_URL` environment variable (see above).
4. Deploy. Each push to the main branch redeploys the site.

## Pre-launch checklist

- [ ] Replace placeholder content with details approved by the firm (practice areas, attorney bio, hero figures)
- [ ] Confirm every claim on the site is accurate and permitted under the advertising rules for advocates in Kenya
- [ ] Add a privacy notice before the contact form goes live
- [ ] Compress the images
- [ ] Connect the backend and test the form end to end
- [ ] Check the site at phone, tablet and desktop widths