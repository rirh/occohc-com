#!/bin/bash

# INPUSLIN Database Setup Script
# This script initializes the Cloudflare D1 database for the INPUSLIN e-commerce website

echo "🚀 Setting up INPUSLIN Database..."

# Check if wrangler is installed
if ! command -v wrangler &> /dev/null; then
    echo "❌ Wrangler CLI is not installed. Please install it first:"
    echo "   npm install -g wrangler"
    exit 1
fi

# Check if user is logged in to Cloudflare
echo "📋 Checking Cloudflare authentication..."
if ! wrangler whoami &> /dev/null; then
    echo "❌ Please log in to Cloudflare first:"
    echo "   wrangler login"
    exit 1
fi

# Create the database
echo "📦 Creating D1 database..."
wrangler d1 create inpuslin

if [ $? -eq 0 ]; then
    echo "✅ Database created successfully!"
    
    echo "📝 Please update your wrangler.jsonc file with the database ID from above."
    echo "   Add the following to your wrangler.jsonc:"
    echo '   "d1_databases": ['
    echo '     {'
    echo '       "binding": "DB",'
    echo '       "database_name": "inpuslin-db",'
    echo '       "database_id": "<DATABASE_ID_FROM_ABOVE>"'
    echo '     }'
    echo '   ]'
    echo ""
else
    echo "❌ Failed to create database. Please check your Cloudflare account and try again."
    exit 1
fi

# Apply the schema
echo "📊 Applying database schema..."
if [ -f "schema.sql" ]; then
    wrangler d1 execute inpuslin --file=./schema.sql
    
    if [ $? -eq 0 ]; then
        echo "✅ Schema applied successfully!"
    else
        echo "❌ Failed to apply schema. Please check the schema.sql file."
        exit 1
    fi
else
    echo "❌ schema.sql file not found in current directory."
    exit 1
fi

echo ""
echo "🎉 Database setup complete!"
echo ""
echo "Next steps:"
echo "1. Update wrangler.jsonc with the database ID (see above)"
echo "2. Set up environment variables:"
echo "   wrangler secret put JWT_SECRET"
echo "3. Deploy your application:"
echo "   npm run deploy"
echo ""
echo "Happy coding! 🛍️"
