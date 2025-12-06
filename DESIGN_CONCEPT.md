# FitMind AI - Design Concept & UI/UX Guidelines

## 🎨 Philosophie de Design

### Principes Fondamentaux

1. **Minimalisme Intelligent**
   - Interface épurée qui met l'accent sur le contenu
   - Réduction de la charge cognitive
   - Hiérarchie visuelle claire

2. **Glassmorphism Moderne**
   - Effets de verre dépoli pour les cartes et modales
   - Transparence avec backdrop-blur
   - Bordures subtiles pour la profondeur

3. **Dark Mode First**
   - Design optimisé pour le mode sombre
   - Mode clair disponible mais secondaire
   - Contraste élevé pour l'accessibilité

4. **Micro-interactions Fluides**
   - Animations subtiles et naturelles
   - Feedback visuel immédiat
   - Transitions smooth (60fps)

5. **Accessibilité WCAG 2.1 AA**
   - Contraste minimum 4.5:1
   - Navigation au clavier
   - Support lecteurs d'écran

---

## 🎨 Palette de Couleurs

### Dark Mode (Principal)

```css
/* Couleurs Principales */
--primary: #00D9FF;           /* Cyan néon - Actions principales */
--secondary: #7C3AED;         /* Violet - Accents */
--accent: #F59E0B;            /* Amber - Alertes, highlights */

/* Backgrounds */
--background: #0A0E27;        /* Fond principal (Dark Blue) */
--surface: #1A1F3A;           /* Surfaces (Glass effect) */
--surface-elevated: #252B45;  /* Surfaces élevées */

/* Text */
--text-primary: #FFFFFF;      /* Texte principal */
--text-secondary: #A1A1AA;   /* Texte secondaire */
--text-tertiary: #71717A;    /* Texte tertiaire */

/* Borders */
--border: rgba(255, 255, 255, 0.1);
--border-hover: rgba(0, 217, 255, 0.3);

/* States */
--success: #10B981;
--warning: #F59E0B;
--error: #EF4444;
--info: #3B82F6;
```

### Light Mode (Secondaire)

```css
--primary: #0066CC;
--secondary: #7C3AED;
--background: #F5F7FA;
--surface: #FFFFFF;
--text-primary: #1F2937;
--text-secondary: #6B7280;
```

---

## 🧩 Composants Clés

### 1. Chat Interface

**Caractéristiques :**
- Messages avec animations d'entrée
- Avatar 3D animé dans la sidebar
- Streaming de réponse en temps réel
- Suggestions rapides (quick replies)
- Markdown support pour formatage

**Layout :**
```
┌─────────────────────────────────────────┐
│  [Avatar 3D]  │  Chat Header            │
│               │  ─────────────────────   │
│               │                          │
│               │  Messages Container      │
│               │  (scrollable)            │
│               │                          │
│               │  ─────────────────────   │
│               │  Input Area              │
└─────────────────────────────────────────┘
```

**Animations :**
- Messages : fade-in + slide-up
- Avatar : rotation subtile + breathing effect
- Input : focus glow effect
- Typing indicator : dots animation

### 2. Dashboard

**Sections :**
1. **Stats Cards** (4 cards)
   - Séances complétées
   - Objectifs atteints
   - Streak actuel
   - Progression

2. **Performance Chart**
   - Graphique interactif (Chart.js)
   - Filtres temporels (7j, 30j, 90j, 1an)
   - Tooltips avec détails

3. **Workout Calendar**
   - Vue calendrier des séances
   - Indicateurs de complétion
   - Quick actions

4. **Recent Activity**
   - Derniers workouts
   - Programmes actifs
   - Notifications

**Layout :**
```
┌─────────────────────────────────────────┐
│  Stats Cards (Grid 4 cols)              │
├─────────────────────────────────────────┤
│  Performance Chart  │  Workout Calendar │
├─────────────────────────────────────────┤
│  Recent Activity                        │
└─────────────────────────────────────────┘
```

### 3. Program Generator

**Flow Multi-étapes :**
1. **Step 1 : Objectif**
   - Cards sélectionnables
   - Icons visuels
   - Animation au hover

2. **Step 2 : Durée & Fréquence**
   - Inputs numériques
   - Sliders optionnels
   - Prévisualisation

3. **Step 3 : Niveau & Équipement**
   - Checkboxes équipement
   - Radio buttons niveau
   - Textarea préférences

4. **Step 4 : Résultat**
   - Programme généré
   - Prévisualisation
   - Actions (Save, PDF, Edit)

**Progress Indicator :**
- Steps visuels avec checkmarks
- Barre de progression
- Navigation prev/next

### 4. 3D Avatar

**Caractéristiques :**
- Modèle 3D (GLB/GLTF)
- Animations :
  - Idle : breathing effect
  - Thinking : rotation subtile
  - Speaking : mouth animation (future)
- Réactions contextuelles
- Orbit controls (désactivés en production)

**Technologies :**
- Three.js + React Three Fiber
- @react-three/drei pour helpers
- GLB model optimisé (< 2MB)

---

## 🎬 Animations & Transitions

### Principes

1. **Timing Functions**
   - Ease-out pour entrées : `[0.23, 1, 0.32, 1]`
   - Ease-in-out pour transitions : `[0.4, 0, 0.2, 1]`
   - Spring pour interactions : `{ type: "spring", stiffness: 300 }`

2. **Durées**
   - Micro : 150ms (hover, focus)
   - Standard : 300ms (transitions)
   - Macro : 500ms (page transitions)

3. **Délais Stagger**
   - Listes : 50-100ms entre items
   - Cards : 100ms entre cards

### Exemples d'Animations

```typescript
// Fade In + Slide Up
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.3 }
};

// Scale on Hover
const scaleHover = {
  whileHover: { scale: 1.02 },
  whileTap: { scale: 0.98 }
};

// Stagger Children
const staggerContainer = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};
```

---

## 📱 Responsive Design

### Breakpoints

```css
sm: 640px   /* Mobile large */
md: 768px   /* Tablet */
lg: 1024px  /* Desktop */
xl: 1280px  /* Desktop large */
2xl: 1536px /* Desktop XL */
```

### Stratégie Mobile-First

1. **Mobile (< 768px)**
   - Stack vertical
   - Navigation bottom sheet
   - Cards pleine largeur
   - Avatar 3D masqué ou réduit

2. **Tablet (768px - 1024px)**
   - Grid 2 colonnes
   - Sidebar collapsible
   - Avatar 3D visible

3. **Desktop (> 1024px)**
   - Layout complet
   - Sidebar fixe
   - Multi-colonnes
   - Hover states actifs

---

## 🎯 Page d'Accueil (Landing)

### Structure

1. **Hero Section**
   - Titre avec gradient text
   - Sous-titre accrocheur
   - CTA principal + secondaire
   - Badge "Propulsé par IA"
   - Scroll indicator

2. **Features Section**
   - 4 features principales
   - Icons + descriptions
   - Grid responsive

3. **Social Proof**
   - Témoignages
   - Statistiques (users, workouts)
   - Logos partenaires (optionnel)

4. **Pricing Section**
   - Plans Free / Premium
   - Comparaison features
   - CTA par plan

5. **Final CTA**
   - Section avec gradient background
   - Message fort
   - CTA principal

### CTA Strategy

**Primary CTA :**
- "Commencer gratuitement"
- Gradient background (primary → secondary)
- Large size, high contrast
- Position : hero + final section

**Secondary CTA :**
- "Voir la démo"
- Outlined style
- Position : hero

**Micro CTAs :**
- "En savoir plus" (links)
- "Découvrir" (features)

---

## 🚀 Performance UI

### Optimisations

1. **Lazy Loading**
   - Images : Next.js Image component
   - Components : React.lazy()
   - 3D Models : Suspense boundaries

2. **Code Splitting**
   - Route-based splitting
   - Component-based splitting
   - Dynamic imports

3. **Animation Performance**
   - Use `transform` and `opacity` only
   - Avoid layout shifts
   - Use `will-change` sparingly
   - GPU acceleration (translateZ(0))

4. **Bundle Size**
   - Tree shaking
   - Remove unused dependencies
   - Optimize 3D models (< 2MB)

---

## 📐 Spacing System

### Scale (8px base)

```
0: 0px
1: 4px
2: 8px
3: 12px
4: 16px
5: 20px
6: 24px
8: 32px
10: 40px
12: 48px
16: 64px
20: 80px
24: 96px
```

### Usage

- **Padding Cards** : 24px (p-6)
- **Gap Grid** : 24px (gap-6)
- **Section Spacing** : 80px (py-20)
- **Component Spacing** : 16px (space-y-4)

---

## 🔤 Typography

### Font Stack

```css
--font-sans: 'Inter', system-ui, sans-serif;
--font-mono: 'JetBrains Mono', monospace;
```

### Scale

```
xs: 12px   (0.75rem)
sm: 14px   (0.875rem)
base: 16px (1rem)
lg: 18px   (1.125rem)
xl: 20px   (1.25rem)
2xl: 24px  (1.5rem)
3xl: 30px  (1.875rem)
4xl: 36px  (2.25rem)
5xl: 48px  (3rem)
6xl: 60px  (3.75rem)
7xl: 72px  (4.5rem)
```

### Weights

- Regular : 400
- Medium : 500
- Semibold : 600
- Bold : 700

---

## 🎭 États des Composants

### Buttons

- **Default** : Surface avec border
- **Hover** : Scale 1.02, border color change
- **Active** : Scale 0.98
- **Disabled** : Opacity 0.5, cursor not-allowed
- **Loading** : Spinner + disabled state

### Inputs

- **Default** : Border subtle
- **Focus** : Border primary, glow effect
- **Error** : Border error, message below
- **Success** : Border success (optionnel)

### Cards

- **Default** : Glass effect, border subtle
- **Hover** : Scale 1.02, border primary, shadow
- **Selected** : Border primary, background primary/10

---

## 🖼️ Images & Assets

### Formats

- **Images** : WebP avec fallback JPG
- **Icons** : SVG (Lucide React)
- **3D Models** : GLB/GLTF optimisés
- **Videos** : MP4 (optionnel, lazy load)

### Optimizations

- Lazy loading
- Responsive images (srcset)
- Compression (TinyPNG, ImageOptim)
- CDN delivery (Vercel)

---

## ✅ Checklist Design

- [ ] Dark mode complet
- [ ] Light mode disponible
- [ ] Responsive (mobile, tablet, desktop)
- [ ] Accessibilité WCAG 2.1 AA
- [ ] Animations fluides (60fps)
- [ ] Loading states
- [ ] Error states
- [ ] Empty states
- [ ] Micro-interactions
- [ ] Glassmorphism cohérent
- [ ] Typography hiérarchie claire
- [ ] Spacing system respecté
- [ ] Colors contrast suffisant

---

*Document de référence design - Version 1.0*

