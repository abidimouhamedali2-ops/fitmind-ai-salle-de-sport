#!/bin/bash

# FitMind AI - Quick Development Start Script
# This script sets up and starts the development environment with browser auto-open

set -e  # Exit on error

echo "🚀 FitMind AI - Development Environment Setup"
echo "=============================================="
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Step 1: Check Node.js installation
echo -e "${BLUE}📋 Step 1: Checking prerequisites...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed!${NC}"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm is not installed!${NC}"
    echo "Please install npm (comes with Node.js)"
    exit 1
fi

if ! command -v python3 &> /dev/null; then
    echo -e "${RED}❌ Python 3 is not installed!${NC}"
    echo "Please install Python 3 from https://www.python.org/"
    exit 1
fi

NODE_VERSION=$(node --version)
NPM_VERSION=$(npm --version)
PYTHON_VERSION=$(python3 --version)

echo -e "${GREEN}✅ Node.js: $NODE_VERSION${NC}"
echo -e "${GREEN}✅ npm: $NPM_VERSION${NC}"
echo -e "${GREEN}✅ Python: $PYTHON_VERSION${NC}"
echo ""

# Step 2: Install frontend dependencies (if needed)
echo -e "${BLUE}📦 Step 2: Checking frontend dependencies...${NC}"
if [ ! -d "frontend/node_modules" ]; then
    echo -e "${YELLOW}⚠️  Frontend dependencies not installed. Installing now...${NC}"
    cd frontend
    npm install
    cd ..
    echo -e "${GREEN}✅ Frontend dependencies installed${NC}"
else
    echo -e "${GREEN}✅ Frontend dependencies already installed${NC}"
fi
echo ""

# Step 3: Check backend setup
echo -e "${BLUE}🔧 Step 3: Checking backend setup...${NC}"
cd backend
if python3 manage.py check > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Backend configuration verified${NC}"
else
    echo -e "${YELLOW}⚠️  Backend check has warnings (this is OK for development)${NC}"
fi
cd ..
echo ""

# Step 4: Kill any existing servers on ports 3000 and 8000
echo -e "${BLUE}🧹 Step 4: Cleaning up existing processes...${NC}"
lsof -ti:3000 | xargs kill -9 2>/dev/null || true
lsof -ti:8000 | xargs kill -9 2>/dev/null || true
sleep 1
echo -e "${GREEN}✅ Ports cleaned${NC}"
echo ""

# Step 5: Start backend
echo -e "${BLUE}📦 Step 5: Starting Backend (Django)...${NC}"
cd backend
python3 manage.py runserver 8000 > /tmp/django-server.log 2>&1 &
BACKEND_PID=$!
cd ..
sleep 2

# Check if backend started
if lsof -i:8000 > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Backend running on http://localhost:8000${NC}"
else
    echo -e "${RED}❌ Backend failed to start. Check /tmp/django-server.log${NC}"
    cat /tmp/django-server.log
    exit 1
fi
echo ""

# Step 6: Start frontend
echo -e "${BLUE}🎨 Step 6: Starting Frontend (Next.js)...${NC}"
cd frontend
npm run dev > /tmp/nextjs-server.log 2>&1 &
FRONTEND_PID=$!
cd ..

echo -e "${YELLOW}⏳ Waiting for frontend to start...${NC}"
sleep 5

# Check if frontend started
if lsof -i:3000 > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Frontend running on http://localhost:3000${NC}"
else
    echo -e "${RED}❌ Frontend failed to start. Check /tmp/nextjs-server.log${NC}"
    tail -20 /tmp/nextjs-server.log
    kill $BACKEND_PID 2>/dev/null || true
    exit 1
fi
echo ""

# Step 7: Open browser
echo -e "${BLUE}🌐 Step 7: Opening browser...${NC}"
sleep 2
if command -v open &> /dev/null; then
    open http://localhost:3000
    echo -e "${GREEN}✅ Browser opened${NC}"
elif command -v xdg-open &> /dev/null; then
    xdg-open http://localhost:3000
    echo -e "${GREEN}✅ Browser opened${NC}"
else
    echo -e "${YELLOW}⚠️  Could not auto-open browser. Please open http://localhost:3000 manually${NC}"
fi
echo ""

# Summary
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "${GREEN}🎉 FitMind AI is running!${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo -e "${BLUE}📍 Frontend:${NC}  http://localhost:3000"
echo -e "${BLUE}📍 Backend:${NC}   http://localhost:8000"
echo -e "${BLUE}📍 API Docs:${NC}  http://localhost:8000/api/docs/"
echo -e "${BLUE}📍 Health:${NC}    http://localhost:8000/api/health/"
echo ""
echo -e "${YELLOW}📝 Logs:${NC}"
echo "   Backend:  tail -f /tmp/django-server.log"
echo "   Frontend: tail -f /tmp/nextjs-server.log"
echo ""
echo -e "${YELLOW}🛑 To stop servers:${NC}"
echo "   kill $BACKEND_PID $FRONTEND_PID"
echo "   or press Ctrl+C and run: lsof -ti:3000,8000 | xargs kill -9"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo -e "${GREEN}✨ Happy coding!${NC}"
echo ""

# Keep script running
wait
