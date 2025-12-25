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
4. npx prisma migrate dev --name init
5. npm run dev

## Notes on migrating data from Django
- Export data from Django's SQLite DB using `python manage.py dumpdata omnexia_app --natural-primary --natural-foreign --indent 2 > data.json`.
- Write a small import script to read JSON and insert into Prisma DB using `@prisma/client`.
- I can add that script next (I left a placeholder in `prisma/seed.js`).

## Next steps I will take
- Implement the rest of public APIs (apply with file upload, status, verify)
- Implement session-based auth & HR APIs
- Add data migration helper script
- Add tests and deployment docs

Happy to open an initial PR with these changes so you can review. Let me know if you want PostgreSQL instead of SQLite now.
