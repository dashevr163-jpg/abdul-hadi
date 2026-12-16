# Portfolio Backend

Express + MongoDB API for Abdul Hadi's portfolio.

**Features:** contact form API (validation, honeypot, rate limiting, optional email), projects API (public read, admin write), JWT admin login, message inbox.

## Run locally

1. `npm install`
2. Create a free cluster at https://www.mongodb.com/atlas, then copy the connection string.
3. `cp .env.example .env` and fill in `MONGO_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`.
   Generate a secret with: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`
4. `npm run seed` (creates your admin login and adds CUE SMS / CUE ZONE)
5. `npm run dev` then open http://localhost:3000

## API

| Method | Route | Access |
|---|---|---|
| GET | /api/projects | Public |
| POST / PUT / DELETE | /api/projects[/:id] | Admin |
| POST | /api/contact | Public (5 per 15 min per IP) |
| GET | /api/contact | Admin |
| PATCH | /api/contact/:id/read | Admin |
| DELETE | /api/contact/:id | Admin |
| POST | /api/auth/login | Public (10 per 15 min per IP) |

## Connect your portfolio

1. Copy `frontend/portfolio-api.js` into your portfolio repo, set `API_URL`, and add `<script src="portfolio-api.js" defer></script>` before `</body>`.
2. Paste `frontend/contact-section.html` into `index.html`, and swap your project cards for `<div id="project-list"></div>`.
3. Put `frontend/admin.html` in your portfolio repo too (set `API_URL`). Visit `/admin.html` to read messages and manage projects.

## Deploy (Render)

1. Push this folder to its own GitHub repo (`.env` is git-ignored, so secrets stay private).
2. On https://render.com create a **Web Service** from the repo. Build command: `npm install`. Start command: `npm start`.
3. Add the environment variables from `.env.example` in Render's dashboard. Set `ALLOWED_ORIGINS` to `https://dashevr163-jpg.github.io`.
4. In MongoDB Atlas, under Network Access, allow Render to connect (0.0.0.0/0 works for a free-tier project).
5. Run `npm run seed` once (Render Shell, or locally with the production `MONGO_URI`).
6. Set `API_URL` in your frontend files to the Render URL and push to GitHub Pages.

Note: Render's free tier sleeps after inactivity, so the first request can take ~30 seconds.
