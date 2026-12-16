# Abdul Hadi Portfolio: simple full-stack version

**Stack:** HTML/CSS/JS (frontend) + Node.js & Express (backend API) + SQLite (database file).
Everything runs from this one folder. No cloud accounts, no database server.

## Setup (about 10 minutes)

1. **Install Node.js**: download the **LTS** version from https://nodejs.org and run the installer (keep clicking Next).
2. **Unzip** this folder somewhere easy, e.g. your Desktop.
3. **Set up email notifications** (optional): copy `.env.example` to `.env`, then create a Google App Password for `dashevr163@gmail.com` and put it in `SMTP_PASS`. Keep `.env` private; it is ignored by Git. Messages are still saved in the admin inbox if email is not configured.
4. **Start it**
   - **Windows:** double-click `start.bat`.
   - **Any computer:** open a terminal inside the folder (Windows: click the folder's address bar, type `cmd`, press Enter. Mac: right-click the folder > New Terminal at Folder) and run:
     ```
     npm install
     npm start
     ```
5. **Open** http://localhost:3000

Admin page: http://localhost:3000/admin.html
Login: `admin@example.com` / `admin12345`

To stop the server press `Ctrl + C`.

## Demo script (5 minutes)

1. Show the portfolio. Point out the Projects section: "These cards come from the database through my API."
2. Scroll to **Let's connect**, send a test message. It shows a success message.
3. Open `/admin.html`, log in, and show the message you just sent arriving. Mark it read, then delete it.
4. In the admin page, **add a new project**. Refresh the portfolio and show it appearing live.
5. Delete the test project.

## How it works (what to tell the owner)

| Part | File | Job |
|---|---|---|
| Frontend | `public/index.html` | The portfolio page. Loads projects and submits the contact form using `fetch()` |
| Admin UI | `public/admin.html` | Private dashboard for messages and projects |
| Backend | `server.js` | REST API: validation, login (bcrypt + JWT), rate limiting, spam trap |
| Database | `data/portfolio.db` | SQLite file with `projects`, `messages`, `admins` tables (created automatically) |

API routes: `GET /api/projects`, `POST /api/contact`, `POST /api/auth/login`, plus admin-only routes to manage projects and messages.

Contact-form messages are stored in SQLite and emailed to `MAIL_TO` (defaults to `dashevr163@gmail.com`) when SMTP is configured. For Gmail, turn on 2-Step Verification and create an App Password in your Google Account security settings. Use that App Password as `SMTP_PASS`; do not use or share your regular Gmail password.

## Show it on another device

Make sure both devices are on the same Wi-Fi, find your computer's IP address, and open `http://YOUR-IP:3000` on the other device.

## Reset everything

Stop the server and delete the `data` folder. It is recreated on the next start.

## Change the admin password

Stop the server, delete the `data` folder, then start with your own values.
- Windows (cmd): `set ADMIN_EMAIL=you@mail.com && set ADMIN_PASSWORD=MyStrongPass1 && npm start`
- Mac/Linux: `ADMIN_EMAIL=you@mail.com ADMIN_PASSWORD=MyStrongPass1 npm start`

## Troubleshooting

- **"node is not recognized":** close and reopen the terminal after installing Node.js.
- **"Your Node.js is too old":** install the latest LTS from nodejs.org.
- **Port 3000 already in use:** run with a different port, e.g. `set PORT=3001 && npm start`, then open that port.
