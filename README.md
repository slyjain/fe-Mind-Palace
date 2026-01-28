# Mind Palace

A futuristic, 3D-feeling landing page for a spatial knowledge management product. Built with React, Tailwind CSS, and Framer Motion.

![Mind Palace](https://img.shields.io/badge/React-18-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-4.x-cyan) ![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.x-purple)

## ✨ Features

- **Immersive 3D Experience** - CSS 3D transforms create depth and spatial feeling
- **Glassmorphism Design** - Modern frosted glass effects with neon accents
- **Parallax Mouse Tracking** - Hero section responds to cursor movement
- **Scroll Animations** - Sections animate into view with Framer Motion
- **Floating 3D Palace** - Animated cube structure as the hero centerpiece
- **Spatial Knowledge Hierarchy** - Interactive visualization of data structure
- **Holographic Cards** - Use case cards with light reflection effects

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/slyjain/fe-Mind-Palace.git

# Navigate to project
cd fe-Mind-Palace

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── assets/
│   ├── textures/          # Grid patterns, noise textures
│   └── icons/             # Custom SVG icons
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx     # Glassmorphic floating navbar
│   │   └── Footer.jsx     # Minimalist footer
│   ├── three/
│   │   ├── FloatingNode.jsx   # 3D floating node component
│   │   └── PalaceScene.jsx    # CSS 3D rotating palace
│   ├── ui/
│   │   ├── GlassCard.jsx      # Reusable glass card
│   │   └── GlowButton.jsx     # Neon glow CTA button
│   └── sections/
│       ├── Hero3D.jsx              # Main hero with 3D palace
│       ├── Features3D.jsx          # Feature cards grid
│       ├── KnowledgeHierarchy3D.jsx # Spatial hierarchy
│       ├── UseCases3D.jsx          # Holographic use cases
│       └── CTA3D.jsx               # Final call-to-action
├── pages/
│   └── Home.jsx           # Main landing page
├── styles/
│   ├── globals.css        # Global styles & utilities
│   └── animations.css     # Keyframe animations
├── App.jsx
└── main.jsx
```

## 🎨 Design System

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| Palace Dark | `#0a0a1a` | Primary background |
| Glass | `rgba(20, 20, 40, 0.6)` | Card backgrounds |
| Neon Cyan | `#00f5ff` | Primary accent |
| Neon Purple | `#b347ff` | Secondary accent |
| Neon Pink | `#ff47ab` | Tertiary accent |

### Typography

- **Display Font**: Orbitron (headings)
- **Body Font**: Exo 2 (paragraphs, UI)

### Key CSS Classes

```css
.glass          /* Glassmorphism container */
.glass-card     /* Enhanced glass card */
.glow-cyan      /* Cyan glow effect */
.scene-3d       /* 3D perspective container */
.card-3d        /* 3D transformable card */
.text-gradient  /* Gradient text effect */
```

## 🛠 Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool & dev server
- **Tailwind CSS 4** - Utility-first styling
- **Framer Motion** - Animations & gestures
- **CSS 3D Transforms** - Depth effects

## 📦 Dependencies

```json
{
  "dependencies": {
    "react": "^19.x",
    "react-dom": "^19.x",
    "framer-motion": "^12.x"
  },
  "devDependencies": {
    "vite": "^7.x",
    "@vitejs/plugin-react": "^5.x",
    "tailwindcss": "^4.x",
    "@tailwindcss/vite": "^4.x"
  }
}
```

## 🎯 Sections Overview

1. **Hero3D** - Full-screen immersive hero with rotating 3D palace, parallax effects, and call-to-action buttons
2. **Features3D** - Six feature cards in a grid with animated SVG connections
3. **KnowledgeHierarchy3D** - Spatial visualization of User → Palace → Wing → Room → Atom hierarchy
4. **UseCases3D** - Four holographic cards showcasing use cases with hover effects
5. **CTA3D** - Full-width section with zoom effect and prominent CTA button

## 📱 Responsive Design

- **Desktop-first** approach (1280px+ primary target)
- Reduced 3D intensity on tablets
- Simplified 2D layout on mobile (preserves glassmorphism)
- Touch-friendly interactions via Framer Motion tap events

## 🔧 Customization

### Adding New Sections

1. Create component in `src/components/sections/`
2. Import and add to `src/pages/Home.jsx`
3. Use `GlassCard` and `GlowButton` for consistency

### Modifying Colors

Edit CSS variables in `src/styles/globals.css`:

```css
:root {
  --neon-cyan: #00f5ff;
  --neon-purple: #b347ff;
  --neon-pink: #ff47ab;
}
```

## 📄 License

MIT License - feel free to use for personal and commercial projects.

---

Built with 🏛️ by the Mind Palace team
