# FitMind AI 🏋️‍♂️✨

> Votre coach personnel intelligent propulsé par l'IA

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![Django](https://img.shields.io/badge/Django-4.2-green)](https://www.djangoproject.com/)
[![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o-blue)](https://openai.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)

FitMind AI est une plateforme web révolutionnaire qui combine intelligence artificielle, machine learning et design moderne pour offrir une expérience d'entraînement personnel personnalisée et engageante.

## ✨ Fonctionnalités Principales

- 💬 **Chat IA Avancé** - Conversation en temps réel avec votre coach IA
- 🎯 **Programmes Personnalisés** - Génération automatique de programmes d'entraînement
- 📊 **Suivi de Performance** - Graphiques et analytics détaillés
- 🥗 **Assistant Nutrition** - Plans alimentaires et conseils nutritionnels
- 🎮 **Gamification** - Badges, streaks et achievements
- 📱 **Interface Moderne** - Design glassmorphism, dark mode, animations fluides
- 🤖 **Avatar 3D** - Avatar animé interactif

## 🚀 Quick Start

**The Easiest Way:**

```bash
# Make the script executable (first time only)
chmod +x dev.sh

# Start everything!
./dev.sh
```

**That's it!** The script will:
- ✅ Check prerequisites
- ✅ Install dependencies if needed
- ✅ Start backend (Django) on port 8000
- ✅ Start frontend (Next.js) on port 3000
- ✅ **Automatically open your browser** to http://localhost:3000

**For detailed setup instructions, see [SETUP_AND_RUN_GUIDE.md](./SETUP_AND_RUN_GUIDE.md)**

### Prérequis

- Node.js 18+ ([Download](https://nodejs.org/))
- Python 3.9+ ([Download](https://www.python.org/))
- OpenAI API Key (optional for now)

### Alternative Methods

**Method 1: Using npm from root**
```bash
npm run dev              # Start frontend only
npm run dev:backend      # Start backend only
```

**Method 2: Manual navigation**
```bash
# Frontend (Terminal 1)
cd frontend
npm run dev

# Backend (Terminal 2)
cd backend
python3 manage.py runserver
```

See [QUICK_START.md](./QUICK_START.md) for a quick reference card.

## 📁 Structure du Projet

```
fitmind-ai/
├── frontend/          # Next.js Application
├── backend/           # Django REST API
├── shared/            # Types partagés
├── docs/              # Documentation
└── docker-compose.yml # Configuration Docker
```

Voir [TECH_SPEC.md](./TECH_SPEC.md) pour la structure complète.

## 🛠️ Stack Technique

### Frontend
- **Framework** : Next.js 14 (App Router)
- **UI** : React 18, Tailwind CSS, Shadcn/UI
- **Animations** : Framer Motion
- **3D** : Three.js + React Three Fiber
- **Charts** : Chart.js

### Backend
- **API** : Django REST Framework
- **WebSocket** : Django Channels
- **Task Queue** : Celery + Redis
- **Database** : PostgreSQL (Supabase)

### IA & ML
- **Conversation** : OpenAI GPT-4o
- **ML Models** : TensorFlow / PyTorch
- **Vector DB** : Pinecone / Supabase Vector

## 📚 Documentation

- [Spécification Technique](./TECH_SPEC.md) - Architecture complète
- [Design Concept](./DESIGN_CONCEPT.md) - Guidelines UI/UX
- [Plan de Développement](./DEVELOPMENT_PLAN.md) - Roadmap détaillée

## 🎨 Design

FitMind AI utilise un design moderne avec :
- **Glassmorphism** - Effets de verre dépoli
- **Dark Mode First** - Optimisé pour le mode sombre
- **Micro-interactions** - Animations fluides et intuitives
- **Responsive** - Mobile-first design

Voir [DESIGN_CONCEPT.md](./DESIGN_CONCEPT.md) pour plus de détails.

## 🔒 Sécurité

- Authentification JWT avec refresh tokens
- Rate limiting sur toutes les APIs
- Validation input côté client et serveur
- HTTPS obligatoire
- Secrets management via variables d'environnement

## 📈 Performance

- **Lighthouse Score** : > 90
- **API Response Time** : < 200ms (p95)
- **Bundle Size** : < 500KB (gzipped)
- **Uptime** : > 99.9%

## 🧪 Tests

```bash
# Frontend
cd frontend
npm run test

# Backend
cd backend
pytest

# E2E
npm run test:e2e
```

## 🚢 Déploiement

### Production

```bash
# Frontend (Vercel)
vercel deploy

# Backend (AWS/Railway)
# Voir docs/DEPLOYMENT.md
```

## 📄 Licence

MIT License - Voir [LICENSE](./LICENSE) pour plus de détails.

## 🤝 Contribution

Les contributions sont les bienvenues ! Veuillez lire [CONTRIBUTING.md](./CONTRIBUTING.md) pour les guidelines.

## 📧 Contact

- **Email** : contact@fitmind.ai
- **Website** : https://fitmind.ai
- **Twitter** : @FitMindAI

## 🙏 Remerciements

- OpenAI pour GPT-4o
- Vercel pour l'hosting
- Supabase pour PostgreSQL
- La communauté open source

---

**Développé avec ❤️ par l'équipe FitMind AI**

