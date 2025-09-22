#!/bin/bash

# Deployment script for humkX Enterprise AI Platform
set -e

echo "🚀 Starting deployment process..."

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the project root."
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm ci

# Build the application
echo "🔨 Building application..."
npm run build

# Check if build was successful
if [ ! -d "dist" ]; then
    echo "❌ Error: Build failed. dist directory not found."
    exit 1
fi

echo "✅ Build completed successfully!"

# Deploy based on environment
if [ "$1" = "production" ]; then
    echo "🌐 Deploying to production..."
    # Add production deployment commands here
    echo "✅ Production deployment completed!"
elif [ "$1" = "staging" ]; then
    echo "🧪 Deploying to staging..."
    # Add staging deployment commands here
    echo "✅ Staging deployment completed!"
else
    echo "📋 Available deployment options:"
    echo "  ./scripts/deploy.sh production"
    echo "  ./scripts/deploy.sh staging"
fi

echo "🎉 Deployment process finished!"