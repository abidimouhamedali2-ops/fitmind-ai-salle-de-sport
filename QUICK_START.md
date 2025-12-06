# 🚀 FitMind AI - Quick Start Card

**Last Updated:** December 4, 2025

---

## ⚡ **FASTEST WAY TO START**

```bash
./dev.sh
```

**That's it!** Browser opens automatically to http://localhost:3000

---

## 📋 **WHAT YOU NEED**

- Node.js 18+ ([Download](https://nodejs.org/))
- Python 3.9+ ([Download](https://www.python.org/))

---

## 🎯 **THREE WAYS TO RUN**

### 1️⃣ **Quick Start** (Recommended) ⭐
```bash
./dev.sh
```
✅ Auto-installs dependencies  
✅ Starts both servers  
✅ Opens browser automatically

### 2️⃣ **Using npm from Root**
```bash
npm run dev              # Frontend only
npm run dev:backend      # Backend only
```

### 3️⃣ **Manual**
```bash
# Frontend
cd frontend && npm run dev

# Backend (new terminal)
cd backend && python3 manage.py runserver
```

---

## 🌐 **URLS**

| Service | URL |
|---------|-----|
| **Website** | http://localhost:3000 |
| **API** | http://localhost:8000 |
| **Docs** | http://localhost:8000/api/docs/ |
| **Health** | http://localhost:8000/api/health/ |

---

## 🛑 **STOP SERVERS**

```bash
lsof -ti:3000,8000 | xargs kill -9
```

---

## 🐛 **TROUBLESHOOTING**

### Port Already in Use?
```bash
lsof -ti:3000,8000 | xargs kill -9
./dev.sh
```

### Need to Reinstall?
```bash
cd frontend
rm -rf node_modules
npm install
cd ..
./dev.sh
```

### Check Logs
```bash
tail -f /tmp/nextjs-server.log    # Frontend
tail -f /tmp/django-server.log    # Backend
```

---

## 📚 **DOCUMENTATION**

- **Setup Guide**: `SETUP_AND_RUN_GUIDE.md` 📖
- **Issue Report**: `ISSUE_RESOLUTION_REPORT.md` 🔍
- **Full Docs**: `README.md` 📄

---

## ✅ **VERIFICATION**

Everything working? You should see:

- ✅ Browser opens to localhost:3000
- ✅ FitMind AI homepage loads
- ✅ Backend health returns "healthy"
- ✅ No errors in console

---

## 💡 **PRO TIPS**

1. Always use `./dev.sh` for smoothest experience
2. Check logs if something breaks
3. Kill ports before restarting
4. Frontend has hot-reload (changes appear instantly)

---

**Need Help?** Read `SETUP_AND_RUN_GUIDE.md` for complete instructions.

---

**Happy Coding! 🎉**
