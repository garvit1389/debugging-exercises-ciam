#!/bin/bash

echo "🚀 Debugging Exercise Setup Script"
echo "================================================"
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker not found. Please install Docker first."
    exit 1
fi

# Check if docker-compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ docker-compose not found. Please install Docker Compose first."
    exit 1
fi

echo "✅ Docker and docker-compose detected"
echo ""

# Check if docker daemon is running
if ! docker ps > /dev/null 2>&1; then
    echo "❌ Docker daemon is not running. Please start Docker."
    exit 1
fi

echo "✅ Docker daemon is running"
echo ""

# Navigate to the directory
DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$DIR"

echo "📁 Working directory: $DIR"
echo ""

# Build images
echo "🔨 Building Docker images..."
docker-compose build

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Build successful!"
    echo ""
    echo "================================================"
    echo "🎯 Next Steps:"
    echo "================================================"
    echo ""
    echo "1. Start the services:"
    echo "   docker-compose up"
    echo ""
    echo "2. Open in browser:"
    echo "   Frontend: http://localhost:3000"
    echo "   Backend:  http://localhost:5000"
    echo ""
    echo "3. Find and fix the 4 bugs!"
    echo "   📖 Read the README.md for bug descriptions"
    echo "   💡 Read DEBUGGING_TIPS.md for techniques"
    echo "   📋 Read QUICK_REFERENCE.md for shortcuts"
    echo ""
    echo "4. Check solutions (only after you're stuck!):"
    echo "   cat SOLUTION.md"
    echo ""
    echo "================================================"
    echo ""
else
    echo "❌ Build failed. Check the error above."
    exit 1
fi
