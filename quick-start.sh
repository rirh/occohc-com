#!/bin/bash

# INPUSLIN Quick Start Script
# This script helps you get the INPUSLIN e-commerce website up and running quickly

echo "🛍️ Welcome to INPUSLIN E-commerce Setup!"
echo "==========================================="

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check prerequisites
echo "📋 Checking prerequisites..."

# Check Node.js
if command_exists node; then
    NODE_VERSION=$(node --version)
    echo "✅ Node.js: $NODE_VERSION"
else
    echo "❌ Node.js is not installed. Please install Node.js 18+ from https://nodejs.org/"
    exit 1
fi

# Check npm
if command_exists npm; then
    NPM_VERSION=$(npm --version)
    echo "✅ npm: $NPM_VERSION"
else
    echo "❌ npm is not installed. Please install npm."
    exit 1
fi

# Check if wrangler is installed
if command_exists wrangler; then
    WRANGLER_VERSION=$(wrangler --version)
    echo "✅ Wrangler: $WRANGLER_VERSION"
else
    echo "⚠️  Wrangler CLI not found. Installing..."
    npm install -g wrangler
fi

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies."
    exit 1
fi

# Check if .env.local exists
if [ ! -f ".env.local" ]; then
    echo ""
    echo "🔐 Setting up environment variables..."
    
    # Generate JWT secret
    JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
    echo "JWT_SECRET=$JWT_SECRET" > .env.local
    echo "✅ Generated JWT_SECRET in .env.local"
else
    echo "✅ .env.local already exists"
fi

# Ask user if they want to set up the database
echo ""
read -p "🗄️  Do you want to set up the Cloudflare D1 database now? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "🚀 Setting up database..."
    if [ -f "setup-database.sh" ]; then
        ./setup-database.sh
    else
        echo "❌ setup-database.sh not found"
    fi
else
    echo "⚠️  Skipping database setup. You can run './setup-database.sh' later."
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Available commands:"
echo "  npm run dev          - Start development server"
echo "  npm run build        - Build for production"
echo "  npm run deploy       - Deploy to Cloudflare Pages"
echo ""
echo "📖 For detailed setup instructions, see SETUP.md"
echo ""
echo "🚀 Ready to start developing your e-commerce site!"
echo "   Run 'npm run dev' to start the development server."
