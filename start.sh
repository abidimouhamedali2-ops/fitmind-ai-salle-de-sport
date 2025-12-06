#!/bin/bash

# FitMind AI - Startup Script
# This script starts both backend and frontend servers

echo "🚀 Starting FitMind AI..."
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to check if port is in use
check_port() {
    lsof -i:$1 > /dev/null 2>&1
}

# Kill existing processes on ports 8000 and 3000
echo "🧹 Cleaning up existing processes..."
lsof -ti:8000 | xargs kill -9 2>/dev/null
lsof -ti:3000 | xargs kill -9 2>/dev/null
sleep 1

# Start Backend
echo ""
echo "${BLUE}📦 Starting Backend (Django)...${NC}"
cd backend
source venv/bin/activate
python manage.py runserver 8000 > /tmp/django-server.log 2>&1 &
BACKEND_PID=$!
cd ..
sleep 2

# Check if backend started
if check_port 8000; then
    echo "${GREEN}✅ Backend running on http://localhost:8000${NC}"
else
    echo "❌ Backend failed to start. Check /tmp/django-server.log"
fi

# Start Frontend
echo ""
echo "${BLUE}🎨 Starting Frontend (Next.js)...${NC}"
cd frontend
npm run dev > /tmp/nextjs-server.log 2>&1 &
FRONTEND_PID=$!
cd ..
sleep 3

# Check if frontend started
if check_port 3000; then
    echo "${GREEN}✅ Frontend running on http://localhost:3000${NC}"
else
    echo "❌ Frontend failed to start. Check /tmp/nextjs-server.log"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🎉 FitMind AI is running!"
echo ""
echo "📍 Frontend:  http://localhost:3000"
echo "📍 Backend:   http://localhost:8000"
echo "📍 API Docs:  http://localhost:8000/api/docs/"
echo ""
echo "📝 Logs:"
echo "   Backend:  tail -f /tmp/django-server.log"
echo "   Frontend: tail -f /tmp/nextjs-server.log"
echo ""
echo "🛑 To stop servers:"
echo "   kill $BACKEND_PID $FRONTEND_PID"
echo "   or: lsof -ti:8000,3000 | xargs kill -9"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

