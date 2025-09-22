#!/bin/bash

# Setup script for humkX Enterprise AI Platform
set -e

echo "🔧 Setting up humkX Enterprise AI Platform..."

# Check Node.js version
echo "📋 Checking Node.js version..."
node_version=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$node_version" -lt 18 ]; then
    echo "❌ Error: Node.js 18 or higher is required. Current version: $(node -v)"
    exit 1
fi
echo "✅ Node.js version: $(node -v)"

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
npm install

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd server && npm install && cd ..

# Copy environment files
echo "⚙️ Setting up environment files..."
if [ ! -f ".env" ]; then
    cp .env.example .env 2>/dev/null || echo "VITE_API_BASE_URL=http://localhost:3001/api" > .env
    echo "✅ Created .env file"
fi

if [ ! -f "server/.env" ]; then
    cp server/.env.example server/.env 2>/dev/null || echo "# Add your environment variables here" > server/.env
    echo "✅ Created server/.env file"
fi

# Make scripts executable
chmod +x scripts/*.sh

echo "🎉 Setup completed successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Update environment variables in .env and server/.env"
echo "2. Set up your database and run migrations: cd server && npm run migrate"
echo "3. Start the development server: npm run dev"
echo "4. Start the backend server: cd server && npm run dev"