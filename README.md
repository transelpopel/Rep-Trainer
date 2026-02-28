# AI Sales Trainer

A web-based SaaS training simulator where sales representatives practice selling a predefined product by conversing with an AI-powered lead driven by OpenAI GPT-4o.

## Overview

AI Sales Trainer is a comprehensive platform that enables:
- **Sales Teams** to practice with realistic AI-powered leads
- **Admins** to manage teams, products, and leads
- **Super Admins** to manage the entire system

The platform provides:
- Real-time conversation with AI leads
- Intelligent performance scoring across 6 metrics
- Personalized improvement tips
- Comprehensive analytics and reporting

## Tech Stack

- **Frontend:** Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS
- **Backend:** Next.js API Routes (Node.js)
- **Database:** Supabase (PostgreSQL)
- **AI:** OpenAI API (GPT-4o)
- **Deployment:** Replit (Production-ready)

## Getting Started

### Prerequisites

- Node.js 20+
- npm or yarn
- Supabase account
- OpenAI API key

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Rep-Trainer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Fill in the following:
   - `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anonymous key
   - `SUPABASE_SERVICE_ROLE_KEY` - Supabase service role key
   - `OPENAI_API_KEY` - OpenAI API key
   - `NEXTAUTH_SECRET` - Generate with: `openssl rand -base64 32`

4. **Run database migrations** (Optional for local development)
   ```bash
   # Execute the migration file in your Supabase dashboard
   # Navigate to: Database > SQL Editor > paste contents of database/migrations/001_initial_schema.sql
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Deploy to Replit

1. **Fork the repository to your GitHub account**

2. **Create a new Replit project**
   - Click "Create Replit" → "Import from GitHub"
   - Select this repository

3. **Configure Replit Secrets**
   - Go to Replit Secrets (Tools → Secrets)
   - Add all environment variables from `.env.example`

4. **Click Run**
   - Replit will automatically install dependencies and start the development server
   - Your app will be available at the provided `.replit.app` URL

## Project Structure

```
Rep-Trainer/
├── app/
│   ├── (auth)/          # Authentication pages
│   ├── (dashboard)/     # Protected dashboard pages
│   ├── api/             # API routes
│   ├── layout.tsx       # Root layout
│   └── globals.css      # Global styles
├── components/          # Reusable React components
├── lib/                 # Utility libraries and helpers
├── types/               # TypeScript type definitions
├── database/            # Database migrations and seeds
├── public/              # Static assets
└── README.md
```

## Features

### Phase 1: Authentication (✅ Complete)
- Email/password login and registration
- Role-based access control
- Session management

### Phase 2: Dashboard (In Progress)
- User management
- Role-based dashboards (Super Admin, Admin, Salesperson)

### Phase 3: Lead Management (Planned)
- Create and manage training leads
- Customize lead profiles
- Assign leads to salespeople

### Phase 4: AI Lead Training (Planned)
- Real-time conversations with AI leads
- Dynamic lead behavior based on profiles
- Session recording and playback

### Phase 5: Scoring & Analytics (Planned)
- Automatic performance scoring
- AI-generated feedback
- Team analytics and reports

## Database Schema

### Core Tables
- `users` - User accounts with roles
- `organizations` - Teams/companies
- `products` - Products being sold
- `leads` - Training leads
- `training_sessions` - Training session records
- `messages` - Conversation messages
- `scoring_results` - Performance scores
- `system_logs` - Audit logs

See `database/migrations/001_initial_schema.sql` for full schema details.

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/register` - New user registration

### Coming Soon
- User management
- Lead management
- Training sessions
- Scoring and analytics

## Development Roadmap

- [ ] User roles and permissions
- [ ] Lead management system
- [ ] AI conversation engine
- [ ] Performance scoring
- [ ] Analytics dashboard
- [ ] Export reports
- [ ] Billing and plans

## Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# OpenAI
OPENAI_API_KEY=sk-your-key

# App
NEXT_PUBLIC_APP_NAME=AI Sales Trainer
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
PORT=3000

# Auth
NEXTAUTH_SECRET=your-secret
NEXTAUTH_URL=http://localhost:3000
```

## Deployment on Replit

The project is fully configured to run on Replit:

1. **replit.nix** - Specifies system dependencies (Node.js 20, PostgreSQL)
2. **.replit** - Configuration for the run command
3. **Environment variables** - Use Replit Secrets instead of .env files

### First Run on Replit
1. Replit will automatically run `npm install`
2. Start the dev server with `npm run dev`
3. Access your app at the provided `.replit.app` URL

### Database Setup on Replit
1. Create a Supabase project (free tier available)
2. Add connection credentials to Replit Secrets
3. Execute migrations in Supabase SQL editor

## Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.

## Changelog

### v1.0.0 (Initial Release)
- Basic project structure
- Authentication system
- Database schema
- Placeholder dashboard
