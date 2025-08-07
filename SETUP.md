# INPUSLIN E-commerce Environment Setup

## Required Environment Variables

### JWT_SECRET

A secure random string used to sign and verify JWT tokens for user authentication.

#### For Development (.env.local):

```bash
# Generate a secure random secret (run in terminal):
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Add to .env.local:
JWT_SECRET=your_generated_secret_here
```

#### For Production (Cloudflare Workers):

```bash
# Set the secret using Wrangler CLI:
wrangler secret put JWT_SECRET

# When prompted, enter your secure random secret
```

### Cloudflare D1 Database

Configure your D1 database in `wrangler.jsonc`:

```json
{
  "name": "inpuslin-fe",
  "compatibility_date": "2024-10-31",
  "pages_build_output_dir": ".next",
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "inpuslin-db",
      "database_id": "your-database-id-here"
    }
  ]
}
```

## Setup Instructions

### 1. Database Setup

```bash
# Make the setup script executable
chmod +x setup-database.sh

# Run the database setup script
./setup-database.sh
```

### 2. Environment Variables Setup

```bash
# Generate JWT secret for development
echo "JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")" > .env.local

# Set JWT secret for production
wrangler secret put JWT_SECRET
```

### 3. Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### 4. Production Deployment

```bash
# Build the application
npm run build

# Deploy to Cloudflare Pages
npm run deploy
```

## Database Schema Overview

The application uses the following tables:

- **users**: User account information
- **user_sessions**: JWT session management
- **cart_items**: Shopping cart storage
- **user_addresses**: User shipping/billing addresses
- **orders**: Order records
- **order_items**: Individual items in orders

## Security Notes

1. **JWT_SECRET**: Must be at least 32 characters long and cryptographically secure
2. **Password Hashing**: Uses Web Crypto API with PBKDF2 and SHA-256
3. **Session Management**: JWT tokens with secure expiration handling
4. **Database Security**: All queries use parameterized statements to prevent SQL injection

## Troubleshooting

### Common Issues

1. **Database not found**: Make sure you've updated the database ID in `wrangler.jsonc`
2. **JWT errors**: Ensure JWT_SECRET is set and matches between environments
3. **CORS issues**: Check that your domain is properly configured in Cloudflare Pages

### Useful Commands

```bash
# Check database tables
wrangler d1 execute inpuslin-db --command="SELECT name FROM sqlite_master WHERE type='table';"

# View all users (development only)
wrangler d1 execute inpuslin-db --command="SELECT id, email, name FROM users;"

# Clear cart for testing
wrangler d1 execute inpuslin-db --command="DELETE FROM cart_items;"
```
