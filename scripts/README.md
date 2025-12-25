Dev scripts and notes

- Run `npm install` in `server-express`
- Copy `.env.example` to `.env` and fill values
- Run `npx prisma generate`
- Run `npx prisma migrate dev --name init` (creates `prisma/dev.db`)
- Run `npm run seed` to populate sample jobs
- Start dev server with `npm run dev`

If you want me to add a Windows `.bat` script for common dev steps, I can add that next.