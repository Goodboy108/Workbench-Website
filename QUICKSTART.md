# Quick Start Guide

## Project Setup Complete ✅

Your Workbench CAD project management platform is scaffolded and ready for development!

## Installation & Setup

### 1. Install Dependencies
```bash
npm install
```
✅ Already completed

### 2. Create Environment File
```bash
cp .env.example .env.local
```

Or manually create `.env.local` with:
```
DATABASE_URL=postgresql://user:password@localhost:5432/workbench
HACKCLUB_CLIENT_ID=your_hackclub_client_id
HACKCLUB_CLIENT_SECRET=your_hackclub_client_secret
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-generate-any-random-string
UPLOAD_DIR=./public/uploads
MAX_FILE_SIZE=104857600
NODE_ENV=development
```

### 3. Setup PostgreSQL Database

**Local Setup:**
```bash
# Install PostgreSQL (if not already installed)
# Create a new database
createdb workbench
```

**Cloud Setup (Optional):**
- Use services like Supabase, Railway, or AWS RDS
- Get your `DATABASE_URL` connection string

### 4. Initialize Database Schema
```bash
npx prisma migrate dev --name init
```

This will:
- Create all database tables
- Generate Prisma client
- Set up relations between tables

### 5. Configure Hack Club OAuth

1. Go to [Hack Club Developer Portal](https://hackclub.com/developer)
2. Create a new OAuth application
3. Set redirect URI to: `http://localhost:3000/api/auth/callback`
4. Copy Client ID and Client Secret to `.env.local`

### 6. Start Development Server
```bash
npm run dev
```

Open http://localhost:3000 in your browser

## Project Structure

```
workbench-website/
├── src/
│   ├── app/
│   │   ├── api/                    # API routes
│   │   │   ├── auth/               # Authentication (Hack Club OAuth)
│   │   │   ├── projects/           # Project management
│   │   │   ├── uploads/            # File uploads
│   │   │   └── reviews/            # Review system
│   │   ├── dashboard/              # Dashboard page
│   │   ├── projects/               # Project management pages
│   │   ├── layout.tsx              # Root layout
│   │   ├── page.tsx                # Landing page
│   │   └── globals.css             # Global styles
│   ├── components/
│   │   ├── auth/                   # Auth components
│   │   ├── project/                # Project components
│   │   └── journal/                # Journal components
│   ├── lib/                        # Utility functions
│   ├── middleware.ts               # Auth middleware
│   └── pages/                      # Additional pages
├── prisma/
│   └── schema.prisma               # Database schema
├── public/                         # Static files
├── package.json                    # Dependencies
├── tsconfig.json                   # TypeScript config
├── next.config.js                  # Next.js config
├── tailwind.config.ts              # Tailwind CSS config
└── README.md                       # Full documentation
```

## Key Features Implemented

### ✅ Frontend
- Landing page with authentication
- Dashboard with project statistics
- Blue/black/white color scheme
- Responsive design with Tailwind CSS
- TypeScript for type safety

### ✅ Backend
- Hack Club OAuth authentication
- API routes for all major features
- Prisma ORM for database
- TypeScript for backend code

### ✅ Database Schema
- **User**: Authentication and user roles
- **Project**: CAD project submissions
- **JournalEntry**: Time tracking and progress logs
- **ProjectFile**: File storage (CAD models, screenshots, docs)
- **Review**: Reviewer feedback system

## Available Scripts

```bash
npm run dev       # Start development server (http://localhost:3000)
npm run build     # Build for production
npm start         # Start production server
npm run lint      # Run ESLint
```

## Next Steps to Complete

1. **Database Setup**
   - Install PostgreSQL
   - Create database
   - Run migrations

2. **Hack Club OAuth Configuration**
   - Register application
   - Add credentials to .env.local

3. **Implement Core Features** (Recommended Order)
   - User authentication flow
   - Project creation and listing
   - File upload functionality
   - Journaling system
   - Review workflow

4. **Add Advanced Features**
   - Email notifications
   - Project analytics
   - Batch uploads
   - User roles and permissions

## Color Scheme

The app uses the requested blue, black, and white color scheme:
- **Primary Blue**: #0066CC
- **Dark Background**: #1A1A1A
- **White/Light Text**: #FFFFFF
- **Gray Accents**: #27272A to #F5F5F5

Customize in:
- `src/app/globals.css` - CSS variables
- `tailwind.config.ts` - Tailwind theme

## Troubleshooting

**Build Errors?**
```bash
npm run build
```

**Port 3000 in use?**
```bash
npm run dev -- -p 3001
```

**Database connection issues?**
- Verify PostgreSQL is running
- Check DATABASE_URL format
- Ensure database exists

**OAuth not working?**
- Verify Client ID and Secret are correct
- Check redirect URI matches
- Ensure NEXTAUTH_URL is set

## Need Help?

- See `README.md` for full documentation
- Check `.github/copilot-instructions.md` for development setup
- Review Prisma docs: https://www.prisma.io/docs/
- Next.js docs: https://nextjs.org/docs

---

**Happy coding! 🚀**
