# Hari Haran P — Full Stack Developer Portfolio

A responsive, full-stack personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Express.js**, and **MongoDB (Mongoose)**. Designed with a crisp white-and-red editorial aesthetic, a dedicated click-only left navigation sidebar, distinct page-opening text animations, an interactive cryptographic demo, and persistent database storage for projects and contact inquiries.

---

## Highlights & Credentials

- **Developer:** Hari Haran P — Chennai, Tamil Nadu, India
- **Institution:** Dhanalakshmi College of Engineering
- **Completed Internship:** **Creator Space Lab** — *Cipher and Decipher Technology* (`Jun 26, 2026 – Jul 10, 2026` · Certificate ID: `CSL-INT-AINL-029`)
- **Incoming Internship:** **Thiranex EduTech LLP** — *Intern - Full Stack Development* (`Dec 07, 2026 – Jan 06, 2027` · Remote / Project-Based · Intern ID: `THX-DEC0726-242`)
- **LinkedIn:** [linkedin.com/in/hari-haran-p-7b20913ba](https://www.linkedin.com/in/hari-haran-p-7b20913ba/)
- **Contact:** `hariharangym7@gmail.com`

---

## Key Features

- **White & Red Editorial Design:** Clean `#FFFFFF` canvas paired with `#DC2626` crimson accents, custom typography (`Bricolage Grotesque`, `Plus Jakarta Sans`, `JetBrains Mono`), and a rotating orbital portrait frame with subtle 3D pointer tilt.
- **Click-Only Left Sidebar Navigation:** Dedicated left-side navigation (`Home`, `About`, `Services`, `Portfolio`, `Contact`) with a responsive mobile slide-out drawer—views switch strictly on click.
- **Unique Page-Opening Text Animations:**
  - **Home:** Word-by-word masked vertical cascade
  - **About:** Cryptographic cipher-decode character scramble
  - **Services:** Horizontal curtain wipe with red drafting underline
  - **Portfolio:** 3D perspective word flip-up
  - **Contact:** Optical blur-to-focus reveal with blinking red cursor
- **Interactive Profile & CV Modal:** Interactive Profile Snapshot switcher, one-click email copy, and a printable/downloadable HTML Curriculum Vitae modal.
- **Interactive Cipher & Decipher Sandbox:** Live browser engine supporting **Vigenère Keyed**, **Caesar Shift**, and **XOR Hex Stream** encryption/decryption.
- **Database-Backed Portfolio & Future Plans:** Seeded with *Cipher and Decipher Technology* plus *Future Plans* roadmap projects; supports adding (`POST /api/projects`) and deleting (`DELETE /api/projects/:id`) projects with persistence across reloads.
- **Contact Form Persistence:** Validates and stores recruiter messages via `POST /api/contact`, clearing fields and displaying a 5-second confirmation banner.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Motion (`motion/react`), Lucide React
- **Backend:** Node.js, Express.js, CORS, dotenv, tsx
- **Database:** MongoDB with Mongoose (plus automatic persistent local JSON fallback in `data/portfolio-db.json` when `MONGODB_URI` is not configured)

---

## Project Structure

```text
├── server.ts                      # Unified Express server + Vite middleware (port 3000)
├── server/
│   ├── db.ts                      # MongoDB connection + persistent local JSON fallback
│   ├── seed.ts                    # Standalone CLI seed script (npm run seed)
│   ├── seedData.ts                # Initial Completed & Future Plans project records
│   ├── models/
│   │   ├── Project.ts             # Mongoose Project schema & DTO
│   │   └── Message.ts             # Mongoose Message schema & DTO
│   └── routes/
│       ├── projects.ts            # GET, POST, DELETE /api/projects
│       └── contact.ts             # POST /api/contact
├── src/
│   ├── App.tsx                    # Main layout shell & click-only page routing
│   ├── types.ts                   # Shared TypeScript interfaces
│   ├── index.css                  # Tailwind v4 & font configuration
│   ├── components/
│   │   ├── AnimatedText.tsx       # 5 distinct page-opening text animations
│   │   ├── PortraitAvatar.tsx     # Orbital SVG ring & 3D hover tilt portrait
│   │   ├── Sidebar.tsx            # Left navigation sidebar & mobile drawer
│   │   ├── ProjectArtwork.tsx     # Inline SVG project cover diagrams
│   │   ├── CipherDemoModal.tsx    # Interactive Cipher & Decipher engine modal
│   │   ├── AddProjectModal.tsx    # Add new project modal form
│   │   └── ResumeModal.tsx        # Formatted CV preview, print & download
│   └── sections/
│       ├── HomeSection.tsx
│       ├── AboutSection.tsx
│       ├── ServicesSection.tsx
│       ├── PortfolioSection.tsx
│       └── ContactSection.tsx
├── DEPLOYMENT.md                  # Cloud deployment & SQL schema reference
├── .env.example                   # Environment variable template
└── package.json
```

---

## Getting Started Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Update `.env` with your MongoDB connection string (optional for local development—omitting `MONGODB_URI` automatically uses persistent local JSON storage):
   ```env
   MONGODB_URI="mongodb+srv://<username>:<password>@cluster0.mongodb.net/hariharan_portfolio?retryWrites=true&w=majority"
   PORT=3000
   ```

4. **Seed MongoDB (optional)**
   ```bash
   npm run seed
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Express API and Vite frontend on `http://localhost:3000` |
| `npm run build` | Compiles the production frontend bundle into `dist/` |
| `npm start` | Runs the production Express server serving `dist/` and `/api/*` |
| `npm run seed` | Resets and seeds initial projects into MongoDB |
| `npm run lint` | Runs TypeScript static type checking (`tsc --noEmit`) |

---

## REST API Endpoints

- `GET /api/health` — Returns server status and active database mode (`mongodb` or `local-json`)
- `GET /api/projects` — Lists all persisted portfolio projects
- `POST /api/projects` — Creates a new `Completed Project` or `Future Plans` entry
- `DELETE /api/projects/:id` — Removes a project by ID
- `POST /api/contact` — Validates and saves a contact inquiry (`name`, `email`, `message`)

---

## Deployment

Detailed instructions for deploying to **Render**, **Vercel**, or **Netlify**, along with `curl` API checks and an optional **PostgreSQL / MySQL** schema reference, are available in [`DEPLOYMENT.md`](./DEPLOYMENT.md).

---

## License

Built by **Hari Haran P** · Chennai, Tamil Nadu, India.
