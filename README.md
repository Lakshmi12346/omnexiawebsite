# Omnexia Express Backend (scaffold)

This folder contains an Express.js scaffold intended to replace the current Django backend.

## What's included
- Express app scaffold
- Prisma schema for PostgreSQL (matches core Django models: JobOpening, JobApplication, ContactSubmission)
- API routes: GET /api/jobs, GET /api/jobs/:id, POST /api/contact
- Example nodemailer integration (uses env SMTP)
- Instructions for generating Prisma client and running migrations

## Quick start
1. Copy `.env.example` to `.env` and fill values.
2. npm install
3. npx prisma generate
4. npx prisma migrate dev --name init (requires a reachable PostgreSQL instance configured in `DATABASE_URL`)
5. npm run seed
6. npm run dev

### Gmail / SMTP setup 🔧
- To receive admin copies of contact submissions in your Gmail inbox, set the following in your local `.env` (do NOT commit):

  - `SMTP_HOST=smtp.gmail.com`
  - `SMTP_PORT=587`
  - `SMTP_USER=omnexiatechnology@gmail.com`
  - `SMTP_PASS=<your-app-password>`  (use a Gmail App Password — see below)
  - `ADMIN_EMAIL=omnexiatechnology@gmail.com`

- Important security notes:
  - **Do not** check your real SMTP password into Git.
  - For Gmail, enable 2‑factor auth and create an App Password to use as `SMTP_PASS`.
  - The server will send a thank-you email to the form submitter and an admin copy to `ADMIN_EMAIL`.

Note: the project no longer falls back to an Ethereal test account — SMTP must be configured for the server to send emails. For local development, you can set `MAIL_ALLOW_NOOP=true` in your `.env` to skip sending emails while still saving submissions to the database. Tests stub the mailer to avoid sending real messages during automated runs.

## Tests
- Run `npm test` to execute basic API smoke tests (requires `npm install` first).
## Notes on migrating data from Django
- Export data from Django's SQLite DB using `python manage.py dumpdata omnexia_app --natural-primary --natural-foreign --indent 2 > data.json`.
- Use the included helper `scripts/migrate_from_django.js` to import the JSON into the Prisma DB: `node scripts/migrate_from_django.js path/to/data.json`.
- The `prisma/seed.js` script also creates a default admin user (username `admin`) if none exists; set `ADMIN_PASSWORD` in your `.env` before running `npm run seed` to customize the default password.

## Notes on sessions & files
- Sessions are stored in PostgreSQL via `connect-pg-simple` (configured from `DATABASE_URL`).
- Resumes are stored locally under `media/resumes/` and are served at `/media/resumes/<filename>`.


## Next steps I will take
- Implement the rest of public APIs (apply with file upload, status, verify) — done
- Implement session-based auth & HR APIs — done
- Add data migration helper script — done
- Add tests and deployment docs — partial

> Note: I updated the frontend `baseURL` to `http://127.0.0.1:8080/api/` in `frontend/src/api.js`. Confirm if you'd like to keep 8080 or use a different port.
Happy to open an initial PR with these changes so you can review. Let me know if you want PostgreSQL instead of SQLite now.
