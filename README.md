# Workbench - CAD Project Management Platform

A modern web platform for managing CAD project submissions, with journaling capabilities, file management, and peer review functionality.

## Features

- **🔐 Hack Club OAuth Integration**: Sign in securely with Hack Club accounts
- **📁 Project Management**: Submit and manage CAD projects with multiple file types
- **📝 Journaling System**: Track time spent and document progress on projects
- **📸 File Uploads**: Support for CAD models, screenshots, and project documents
- **👥 Reviewer Workflow**: Complete review system with ratings and comments
- **🎨 Modern UI**: Blue, black, and white color scheme with responsive design

## Tech Stack

- **Frontend**: React 18, Next.js 15, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: Hack Club OAuth
- **File Storage**: Local/S3 compatible storage
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database
- Hack Club OAuth credentials

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd workbench-website
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

4. Set up the database
```bash
npx prisma migrate dev --name init
```

5. Start the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Configuration

### Hack Club OAuth Setup

1. Register your application at Hack Club Developer Portal
2. Add OAuth credentials to `.env.local`:
   ```
   HACKCLUB_CLIENT_ID=your_client_id
   HACKCLUB_CLIENT_SECRET=your_client_secret
   ```

### Database Setup

PostgreSQL connection should be configured in `.env.local`:
```
DATABASE_URL=postgresql://user:password@localhost:5432/workbench
```

### File Upload Configuration

Configure upload directory and max file size:
```
UPLOAD_DIR=./public/uploads
MAX_FILE_SIZE=104857600  # 100MB
```

## Project Structure

```
src/
├── app/
│   ├── api/              # API routes
│   │   ├── auth/         # Authentication endpoints
│   │   ├── projects/     # Project management
│   │   ├── uploads/      # File upload handling
│   │   └── reviews/      # Review system
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Landing page
│   ├── dashboard/        # Dashboard pages
│   └── globals.css       # Global styles
├── components/           # Reusable components
├── lib/                  # Utility functions
└── pages/               # Additional pages
prisma/
├── schema.prisma        # Database schema
└── migrations/          # Database migrations
public/                  # Static assets
```

## Database Schema

### User Model
- ID, Email, Name, Hack Club ID
- Role (Participant, Reviewer, Admin)
- Timestamps

### Project Model
- ID, Title, Description
- User reference
- Status (Draft, Submitted, Under Review, Accepted, Rejected)
- Timestamps

### JournalEntry Model
- ID, Project reference, User reference
- Title, Content, Hours Spent
- Timestamps

### ProjectFile Model
- ID, Project reference, User reference
- File Type (CAD Model, Screenshot, Document, Other)
- File name, URL, Size
- Timestamp

### Review Model
- ID, Project reference, Reviewer reference
- Rating (1-5), Comment
- Status (Pending, Completed, Rejected)
- Timestamps

## API Endpoints

### Authentication
- `GET /api/auth/hackclub` - Initiate Hack Club OAuth
- `GET /api/auth/callback` - OAuth callback
- `GET /api/auth/me` - Get current user

### Projects
- `GET /api/projects` - List projects
- `POST /api/projects` - Create project
- `GET /api/projects/[id]` - Get project details
- `PUT /api/projects/[id]` - Update project
- `DELETE /api/projects/[id]` - Delete project

### Journals
- `GET /api/projects/[id]/journals` - List journal entries
- `POST /api/projects/[id]/journals` - Create journal entry
- `PUT /api/journals/[id]` - Update journal entry

### Files
- `POST /api/uploads` - Upload file
- `DELETE /api/uploads/[id]` - Delete file

### Reviews
- `GET /api/reviews` - List reviews (for reviewers)
- `GET /api/projects/[id]/reviews` - Get project reviews
- `POST /api/reviews` - Submit review
- `PUT /api/reviews/[id]` - Update review

## Development

### Running Tests
```bash
npm test
```

### Building for Production
```bash
npm run build
npm start
```

### Code Quality
```bash
npm run lint
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `HACKCLUB_CLIENT_ID` | Hack Club OAuth client ID | Yes |
| `HACKCLUB_CLIENT_SECRET` | Hack Club OAuth client secret | Yes |
| `NEXTAUTH_URL` | Application URL | Yes |
| `NEXTAUTH_SECRET` | Session secret (random string) | Yes |
| `UPLOAD_DIR` | Directory for file uploads | No |
| `MAX_FILE_SIZE` | Maximum upload size in bytes | No |
| `NODE_ENV` | Environment (development/production) | No |

## Security Considerations

- All uploads are validated by file type and size
- Authentication requires Hack Club OAuth
- Database queries use Prisma ORM to prevent SQL injection
- Session tokens are httpOnly cookies
- HTTPS is enforced in production

## Contributing

Contributions are welcome! Please follow these guidelines:
1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Support

For issues, questions, or suggestions, please open an issue on GitHub or contact the team.

## Roadmap

- [ ] Email notifications
- [ ] Advanced project analytics
- [ ] Batch file uploads
- [ ] Project collaboration features
- [ ] Mobile app
- [ ] Third-party integrations
