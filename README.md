# Mirage LSD - Official Resource Portal

The official resource portal for Mirage LSD, the first Live-Stream Diffusion AI video model with zero latency (<40ms response time).

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm
- SQLite (for local development)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/miragelsd-org.git
cd miragelsd-org

# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env

# Generate Prisma client
pnpm prisma generate

# Run database migrations
pnpm prisma migrate dev

# Start development server
pnpm dev
```

Visit http://localhost:3000 to see the site.

## 📁 Project Structure

```
miragelsd-org/
├── src/
│   ├── app/              # Next.js 14 App Router
│   │   ├── api/          # API routes
│   │   ├── page.tsx      # Landing page
│   │   └── layout.tsx    # Root layout
│   ├── components/       # React components
│   │   └── ui/           # shadcn/ui components
│   └── lib/              # Utilities and configs
├── prisma/               # Database schema
├── public/               # Static assets
└── research.md           # SEO research findings
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + shadcn/ui
- **Database**: Prisma + SQLite (local) / PostgreSQL (production)
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod
- **Analytics**: Google Analytics + Plausible

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to Vercel
3. Configure environment variables:
   ```
   DATABASE_URL=your_database_url
   NEXT_PUBLIC_SITE_URL=https://miragelsd.org
   ```
4. Enable Edge Runtime for API routes
5. Deploy!

### Manual Deployment

```bash
# Build for production
pnpm build

# Start production server
pnpm start
```

### Environment Variables

Create a `.env` file:

```env
# Database
DATABASE_URL="file:./dev.db"  # SQLite for local
# DATABASE_URL="postgresql://..."  # PostgreSQL for production

# Optional: Email Service
RESEND_API_KEY="re_..."
# or
SENDGRID_API_KEY="SG..."
```

## 📊 Performance Targets

- Lighthouse Score: ≥ 95
- CLS: < 0.1
- LCP: < 2s
- FCP: < 1.5s

## 🔧 Development Commands

```bash
# Development
pnpm dev              # Start dev server
pnpm lint             # Run ESLint
pnpm type-check       # TypeScript check

# Database
pnpm prisma studio    # Open Prisma Studio
pnpm prisma migrate dev   # Run migrations
pnpm prisma generate  # Generate client

# Production
pnpm build            # Build for production
pnpm start            # Start production server
```

## 📝 Content Management

Content files are located in:
- `/guides/` - Tutorial and guide content
- `/blog/` - Blog posts and news
- `/resources/` - Whitepapers and datasets

To add new content:
1. Create markdown files in appropriate directories
2. Update sitemap.xml routes
3. Add navigation links

## 🔐 Security

- All downloads include SHA256 checksums
- Environment variables for sensitive data
- Rate limiting on API endpoints
- Input validation with Zod
- SQL injection protection via Prisma

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 🙏 Acknowledgments

- Decart AI for creating Mirage LSD
- shadcn for the UI components
- Vercel for hosting infrastructure

## 📞 Support

- Discord: [Join our server](https://discord.gg/miragelsd)
- Twitter: [@DecartAI](https://twitter.com/DecartAI)
- Email: info@decart.ai

---

Built with ❤️ by the Mirage LSD Community