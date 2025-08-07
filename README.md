# INPUSLIN - Premium Baby Stroller E-commerce

A modern, full-featured e-commerce website for premium baby strollers built with Next.js 15, Cloudflare D1, and Edge Runtime.

## ✨ Features

- 🛍️ **Full E-commerce Functionality**
  - Product catalog with detailed views
  - Shopping cart with persistent storage
  - User authentication and account management
  - Order processing and tracking

- 🔐 **Secure Authentication**
  - JWT-based authentication
  - Secure password hashing with Web Crypto API
  - Session management with automatic cleanup

- 🗄️ **Cloudflare D1 Database**
  - Lightning-fast edge database
  - Secure SQL queries with prepared statements
  - Automatic scaling and backup

- 🎨 **Modern UI/UX**
  - Responsive design with Tailwind CSS
  - Beautiful components with shadcn/ui
  - Dark/light theme support
  - Mobile-first approach

- 🚀 **Performance Optimized**
  - Next.js 15 App Router
  - Edge Runtime for global performance
  - Optimized images and assets
  - SEO-friendly structure

## 🚀 Quick Start

### Option 1: One-command setup

```bash
./quick-start.sh
```

### Option 2: Manual setup

1. **Install dependencies:**

```bash
npm install
```

2. **Set up environment variables:**

```bash
# Generate JWT secret
echo "JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")" > .env.local
```

3. **Set up Cloudflare D1 database:**

```bash
./setup-database.sh
```

4. **Start development server:**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your application.

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (main)/            # Main page
│   ├── products/          # Product catalog and details
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── warranty/          # Warranty information
│   ├── guides/            # User guides
│   ├── faq/               # FAQ page
│   ├── support/           # Customer support
│   └── api/               # API routes
│       ├── auth/          # Authentication endpoints
│       └── cart/          # Cart management endpoints
├── components/            # Reusable React components
│   ├── auth/              # Authentication components
│   ├── cart/              # Shopping cart components
│   ├── providers/         # React context providers
│   └── ui/                # UI components (shadcn/ui)
├── config/                # Configuration files
├── lib/                   # Utility functions and services
└── hooks/                 # Custom React hooks
```

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Runtime**: Cloudflare Workers (Edge Runtime)
- **Database**: Cloudflare D1 (SQLite-compatible)
- **Authentication**: JWT with Web Crypto API
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **Language**: TypeScript
- **Deployment**: Cloudflare Pages

## 🗄️ Database Schema

The application uses a comprehensive database schema with the following tables:

- `users` - User account information
- `user_sessions` - Session management
- `cart_items` - Shopping cart storage
- `user_addresses` - Shipping and billing addresses
- `orders` - Order records
- `order_items` - Order line items

See `schema.sql` for the complete database structure.

## 🔧 Configuration

### Environment Variables

- `JWT_SECRET` - Secret key for JWT token signing (required)

### Cloudflare Configuration

Update `wrangler.jsonc` with your D1 database ID:

```json
{
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "inpuslin-db",
      "database_id": "your-database-id"
    }
  ]
}
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server locally
- `npm run lint` - Run ESLint
- `npm run deploy` - Deploy to Cloudflare Pages

## 🚀 Deployment

1. **Build the application:**

```bash
npm run build
```

2. **Set production environment variables:**

```bash
wrangler secret put JWT_SECRET
```

3. **Deploy to Cloudflare Pages:**

```bash
npm run deploy
```

## 🛡️ Security Features

- Secure password hashing with PBKDF2
- JWT tokens with secure expiration
- SQL injection prevention with prepared statements
- CSRF protection
- Secure HTTP headers
- Input validation and sanitization

## 📖 Documentation

- [Setup Guide](SETUP.md) - Detailed setup instructions
- [API Documentation](docs/api.md) - API endpoints reference
- [Database Schema](schema.sql) - Complete database structure

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:

- Check the [FAQ page](/faq)
- Visit our [Support center](/support)
- Review the [SETUP.md](SETUP.md) guide

---

Built with ❤️ for modern families who demand the best for their little ones.
