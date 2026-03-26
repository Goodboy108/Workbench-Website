# Workbench Website - Development Setup

Next.js full-stack application for CAD project management with Hack Club OAuth.

✅ Project scaffolded with TypeScript, Tailwind CSS, and ESLint
✅ Database schema defined with Prisma ORM
✅ Authentication endpoints configured for Hack Club OAuth
✅ Basic API routes and page structure created
✅ Dependencies installed

## Next Steps

1. **Set up PostgreSQL Database**
   - Install PostgreSQL locally or use a cloud provider
   - Create a database named 'workbench'
   - Update `DATABASE_URL` in `.env.local`

2. **Configure Hack Club OAuth**
   - Register at Hack Club Developer Portal
   - Add credentials to `.env.local`:
     - `HACKCLUB_CLIENT_ID`
     - `HACKCLUB_CLIENT_SECRET`

3. **Initialize Database**
   - Run: `npx prisma migrate dev --name init`
   - This creates all tables from the schema

4. **Start Development Server**
   - Run: `npm run dev`
   - Open http://localhost:3000

## Environment Variables
Create `.env.local` with:
```
DATABASE_URL=postgresql://user:password@localhost:5432/workbench
HACKCLUB_CLIENT_ID=your_client_id
HACKCLUB_CLIENT_SECRET=your_client_secret
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-random-secret
```

## Features Ready to Implement

- Dashboard with project statistics
- Project submission and management
- File upload for CAD models and screenshots
- Journaling system for time tracking
- Review workflow with ratings and comments
- User role management (Participant, Reviewer, Admin)
