# 🚀 FitMind AI - Complete Setup & Run Guide

**Last Updated:** December 4, 2025  
**Issue Resolved:** npm run dev path error

---

## ⚠️ **IMPORTANT: Understanding the Project Structure**

This is a **monorepo** with separate frontend and backend:

```
fitmind-ai salle de sport/
├── frontend/              ← Next.js app (package.json HERE)
│   ├── package.json
│   ├── app/
│   └── components/
├── backend/               ← Django app
│   ├── manage.py
│   └── apps/
├── package.json          ← NEW: Root helper scripts
├── dev.sh                ← NEW: Quick start script ⭐
├── start.sh              ← Existing start script
└── README.md
```

**The Error You Encountered:**
```
npm error path /Users/mac/Desktop/my portfolio /fitmind-ai salle de sport /package.json
npm error errno -2
npm error enoent Could not read package.json
```

**Why It Happened:**
- You ran `npm run dev` from the **root directory**
- But `package.json` was only in the **frontend/** subdirectory
- npm couldn't find the file

**The Fix:**
- I created a root `package.json` with helper scripts
- I created a `dev.sh` script that handles everything automatically
- I updated frontend scripts to auto-open browser

---

## ✅ **SOLUTION: Three Ways to Run the Project**

### **Method 1: Quick Start Script (EASIEST)** ⭐ **RECOMMENDED**

This is the **easiest and most reliable** method. Just run:

```bash
./dev.sh
```

**What it does:**
1. ✅ Checks Node.js, npm, and Python are installed
2. ✅ Installs frontend dependencies if needed
3. ✅ Verifies backend configuration
4. ✅ Cleans up any existing servers on ports 3000 and 8000
5. ✅ Starts backend (Django) on port 8000
6. ✅ Starts frontend (Next.js) on port 3000
7. ✅ **Automatically opens browser** to http://localhost:3000
8. ✅ Shows you all the URLs and how to stop servers

**Output you'll see:**
```
🚀 FitMind AI - Development Environment Setup
==============================================

📋 Step 1: Checking prerequisites...
✅ Node.js: v20.11.0
✅ npm: 10.2.4
✅ Python: Python 3.9.6

📦 Step 2: Checking frontend dependencies...
✅ Frontend dependencies already installed

🔧 Step 3: Checking backend setup...
✅ Backend configuration verified

🧹 Step 4: Cleaning up existing processes...
✅ Ports cleaned

📦 Step 5: Starting Backend (Django)...
✅ Backend running on http://localhost:8000

🎨 Step 6: Starting Frontend (Next.js)...
✅ Frontend running on http://localhost:3000

🌐 Step 7: Opening browser...
✅ Browser opened

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎉 FitMind AI is running!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📍 Frontend:  http://localhost:3000
📍 Backend:   http://localhost:8000
📍 API Docs:  http://localhost:8000/api/docs/
📍 Health:    http://localhost:8000/api/health/
```

---

### **Method 2: Using Root npm Scripts** 

Now you can run npm commands from the root directory:

```bash
# Run frontend only
npm run dev

# Run backend only
npm run dev:backend

# Install all dependencies
npm run install:all

# Build frontend
npm run build

# Run linter
npm run lint
```

**Behind the scenes:** These scripts automatically `cd` into the correct directory.

---

### **Method 3: Manual Navigation (Traditional)**

If you prefer to run commands manually:

#### **For Frontend:**
```bash
cd frontend
npm install          # First time only
npm run dev          # Start development server
```

#### **For Backend:**
```bash
cd backend
python3 manage.py runserver
```

#### **For Both (separate terminals):**

**Terminal 1 (Backend):**
```bash
cd backend
python3 manage.py runserver 8000
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

Then manually open: http://localhost:3000

---

## 🔧 **First Time Setup**

### Prerequisites

**Required Software:**
- **Node.js** 18+ ([Download](https://nodejs.org/))
- **npm** 8+ (comes with Node.js)
- **Python** 3.9+ ([Download](https://www.python.org/))

**Check if installed:**
```bash
node --version   # Should show v18.x or higher
npm --version    # Should show 8.x or higher
python3 --version # Should show Python 3.9 or higher
```

### Installation Steps

**Option A: Automatic (Using dev.sh)**
```bash
chmod +x dev.sh
./dev.sh
```
The script will install dependencies automatically if needed.

**Option B: Manual**
```bash
# 1. Install frontend dependencies
cd frontend
npm install
cd ..

# 2. Install backend dependencies
cd backend
pip3 install -r requirements.txt
cd ..

# 3. Run database migrations
cd backend
python3 manage.py migrate
cd ..

# 4. Start development
./dev.sh
```

---

## 🌐 **Accessing the Application**

Once running, you can access:

| Service | URL | Description |
|---------|-----|-------------|
| **Frontend** | http://localhost:3000 | Main website |
| **Backend API** | http://localhost:8000 | Django REST API |
| **API Documentation** | http://localhost:8000/api/docs/ | Swagger/OpenAPI docs |
| **Health Check** | http://localhost:8000/api/health/ | System status |
| **API Info** | http://localhost:8000/api/info/ | Available endpoints |
| **Admin Panel** | http://localhost:8000/admin/ | Django admin |

---

## 🛑 **Stopping the Servers**

### If started with `./dev.sh`:

**Method 1: Ctrl+C**
- Press `Ctrl+C` in the terminal
- Then run: `lsof -ti:3000,8000 | xargs kill -9`

**Method 2: Kill by PID**
The script shows you the process IDs (PIDs). Use:
```bash
kill [BACKEND_PID] [FRONTEND_PID]
```

**Method 3: Force kill all**
```bash
lsof -ti:3000,8000 | xargs kill -9
```

---

## 🐛 **Troubleshooting**

### Problem: "npm: command not found"

**Solution:**
```bash
# Check if Node.js is installed
node --version

# If not, install from https://nodejs.org/
# After installation, restart terminal
```

### Problem: "python3: command not found"

**Solution:**
```bash
# On macOS (using Homebrew)
brew install python3

# Or download from https://www.python.org/
```

### Problem: "Port 3000 already in use"

**Solution:**
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Then restart
./dev.sh
```

### Problem: "Port 8000 already in use"

**Solution:**
```bash
# Kill process on port 8000
lsof -ti:8000 | xargs kill -9

# Then restart
./dev.sh
```

### Problem: "Frontend fails to start"

**Solution:**
```bash
# Reinstall dependencies
cd frontend
rm -rf node_modules package-lock.json
npm install
cd ..

# Then restart
./dev.sh
```

### Problem: "Backend fails to start"

**Check the logs:**
```bash
tail -f /tmp/django-server.log
```

**Common fixes:**
```bash
cd backend

# Run migrations
python3 manage.py migrate

# Check for errors
python3 manage.py check

cd ..
```

### Problem: "Browser doesn't auto-open"

**Solution:**
- The script will show a warning
- Manually open: http://localhost:3000
- Or use: `open http://localhost:3000` (macOS) or `xdg-open http://localhost:3000` (Linux)

---

## 📊 **Monitoring & Logs**

### View Real-time Logs

**Backend logs:**
```bash
tail -f /tmp/django-server.log
```

**Frontend logs:**
```bash
tail -f /tmp/nextjs-server.log
```

### Check System Health

```bash
# Check if servers are running
lsof -i:3000  # Frontend
lsof -i:8000  # Backend

# Check backend health endpoint
curl http://localhost:8000/api/health/

# Check API info
curl http://localhost:8000/api/info/
```

---

## 🎯 **Development Workflow**

### Typical Development Session

```bash
# 1. Start development environment
./dev.sh

# 2. Browser opens automatically to http://localhost:3000

# 3. Make changes to files
# - Frontend: Changes auto-reload (Hot Module Replacement)
# - Backend: Restart server if needed

# 4. View logs if needed
tail -f /tmp/nextjs-server.log
tail -f /tmp/django-server.log

# 5. Test API endpoints
curl http://localhost:8000/api/health/

# 6. When done, stop servers
# Press Ctrl+C and run:
lsof -ti:3000,8000 | xargs kill -9
```

---

## 🚀 **Production Build**

### Build for Production

```bash
# Build frontend
cd frontend
npm run build
npm run start  # Test production build locally

# Backend is production-ready as-is
# Deploy with Gunicorn or similar WSGI server
```

### Environment Variables

**Frontend (.env.local):**
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_WS_URL=ws://localhost:8001
```

**Backend (.env):**
```env
DEBUG=True
SECRET_KEY=your-secret-key
DATABASE_URL=postgresql://...
OPENAI_API_KEY=sk-...
```

---

## 📚 **Additional Resources**

### Documentation Files

- `README.md` - Project overview
- `TECH_SPEC.md` - Technical specifications
- `PROJECT_AUDIT_REPORT.md` - Audit findings
- `IMPLEMENTATION_PLAN.md` - Development roadmap
- `ENHANCEMENTS_SUMMARY.md` - Recent improvements
- `ENHANCEMENTS_README.md` - Enhancement guide
- **`SETUP_AND_RUN_GUIDE.md`** - This file

### Scripts Available

- `dev.sh` ⭐ - Quick development start (auto-opens browser)
- `start.sh` - Alternative start script
- `test-enhancements.sh` - Test all enhancements

### Make Scripts Executable

```bash
chmod +x dev.sh start.sh test-enhancements.sh
```

---

## ✅ **Quick Reference Card**

| Task | Command |
|------|---------|
| **Start everything** | `./dev.sh` |
| **Start frontend only** | `npm run dev` (from root) or `cd frontend && npm run dev` |
| **Start backend only** | `npm run dev:backend` (from root) or `cd backend && python3 manage.py runserver` |
| **Install dependencies** | `npm run install:all` |
| **Build for production** | `npm run build` |
| **Run tests** | `npm run test` |
| **Check code quality** | `npm run check` |
| **Stop servers** | `lsof -ti:3000,8000 \| xargs kill -9` |
| **View logs** | `tail -f /tmp/nextjs-server.log` or `/tmp/django-server.log` |

---

## 🎉 **Success Checklist**

After running `./dev.sh`, you should see:

- ✅ Both servers start without errors
- ✅ Browser opens automatically to http://localhost:3000
- ✅ Frontend loads and displays the FitMind AI homepage
- ✅ Backend health check responds: http://localhost:8000/api/health/
- ✅ API docs accessible: http://localhost:8000/api/docs/

---

## 💡 **Pro Tips**

1. **Always use `./dev.sh`** for the smoothest experience
2. **Check logs** if something isn't working: `/tmp/django-server.log` or `/tmp/nextjs-server.log`
3. **Clean ports** before starting if you get "port in use" errors
4. **Use hot reload** - Frontend changes appear instantly, no need to restart
5. **Test API health** regularly: `curl http://localhost:8000/api/health/`

---

**Happy Coding! 🚀**

If you encounter any issues not covered here, check the logs or refer to the other documentation files.
