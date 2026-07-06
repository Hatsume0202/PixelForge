# PixelForge - AI Game Asset Generator & Manager

> **A cyberpunk-themed web application for generating, managing, and organizing AI-powered game assets.**

![Version](https://img.shields.io/badge/version-1.0.0-00f0ff?style=flat-square)
![React](https://img.shields.io/badge/React-19-00f0ff?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-6-00f0ff?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-00f0ff?style=flat-square&logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-8-00f0ff?style=flat-square&logo=vite)

---

## ✨ Features

### 🎨 AI Asset Generation
- **Multi-Style Support**: Generate assets in 8 distinct styles — Pixel Art, Low Poly, Flat Design, Realistic, Anime, Vector, Voxel, and Watercolor
- **Multiple AI Models**: Choose from 4 specialized AI models optimized for different asset types
- **Advanced Controls**: Adjust dimensions, guidance scale, seed values, and negative prompts for fine-tuned results
- **Real-time Progress**: Track generation progress with live status updates and estimated completion

### 📚 Asset Library
- **Grid View**: Browse all generated assets in a responsive grid layout
- **Advanced Filtering**: Filter by asset type, art style, search by name/tags, and sort by various criteria
- **Asset Details**: View comprehensive metadata including dimensions, format, file size, and generation prompt
- **Quick Actions**: Export, edit tags, or delete assets directly from the interface

### 📁 Collections
- **Smart Organization**: Group related assets into themed collections
- **Visual Browsing**: Cover-image based collection cards for intuitive navigation
- **Collection Management**: Create, edit, and delete collections with ease

### 📊 Dashboard
- **At-a-Glance Stats**: Monitor total assets, collections, generations, and storage usage
- **Activity Feed**: Track recent activity including generations, exports, and edits
- **Quick Actions**: Jump directly to Generator or Library

### ⚙️ Settings
- **Profile Management**: Update display name, email, and bio
- **API Configuration**: Manage API keys and default generation settings
- **Storage Insights**: Monitor storage usage with visual progress indicators

---

## 🚀 Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI Framework |
| **TypeScript 6** | Type Safety |
| **Vite 8** | Build Tool & Dev Server |
| **Tailwind CSS v4** | Styling & Theme |
| **Zustand** | State Management |
| **React Router v6** | Routing & Navigation |
| **Lucide React** | Icon Library |

---

## 📁 Project Structure

```
pixelforge/
├── public/
│   └── favicon.svg              # Cyberpunk-themed favicon
├── src/
│   ├── components/
│   │   ├── common/              # Reusable UI components
│   │   │   ├── Badge.tsx        # Colored status/tag badges
│   │   │   ├── Button.tsx       # Multi-variant button component
│   │   │   ├── Card.tsx         # Versatile card container
│   │   │   ├── Input.tsx        # Input & Textarea fields
│   │   │   ├── Modal.tsx        # Overlay modal dialog
│   │   │   └── StatCard.tsx     # Dashboard statistic card
│   │   └── layout/              # Layout components
│   │       ├── AppLayout.tsx    # Main app shell (sidebar + header + outlet)
│   │       ├── Header.tsx       # Top navigation bar
│   │       └── Sidebar.tsx      # Collapsible side navigation
│   ├── data/
│   │   └── mockData.ts          # Mock data & utility functions
│   ├── pages/
│   │   ├── Dashboard.tsx        # Main dashboard with stats & activity
│   │   ├── Generator.tsx        # AI asset generation interface
│   │   ├── Library.tsx          # Asset library with filters
│   │   ├── AssetDetail.tsx      # Single asset detail view
│   │   ├── Collections.tsx      # Collection management
│   │   └── Settings.tsx         # User preferences & configuration
│   ├── stores/
│   │   ├── useAssetStore.ts     # Asset CRUD & filtering state
│   │   ├── useCollectionStore.ts # Collection management state
│   │   ├── useGeneratorStore.ts # Generation process state
│   │   └── useUIStore.ts        # UI state (sidebar, modals)
│   ├── types/
│   │   └── index.ts             # TypeScript type definitions
│   ├── App.tsx                  # Root component with routing
│   ├── main.tsx                 # Application entry point
│   └── index.css                # Global styles & Tailwind theme
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── package.json
└── README.md
```

---

## 🎨 Cyberpunk Theme

The application features a fully customized dark cyberpunk aesthetic:

| Token | Value | Usage |
|---|---|---|
| `--color-bg-primary` | `#07070d` | Main background |
| `--color-accent-cyan` | `#00f0ff` | Primary accent (neon cyan) |
| `--color-accent-magenta` | `#ff00aa` | Secondary accent (neon pink) |
| `--color-accent-green` | `#00ff88` | Success states |
| `--color-accent-purple` | `#7c3aed` | Tertiary accent |

- **Typography**: Orbitron (display), Inter (body), JetBrains Mono (code)
- **Effects**: Neon glow shadows, gradient borders, subtle CSS grid overlay
- **Animations**: Glow pulses, fade-in, slide-up transitions

---

## 🛠️ Getting Started

### Prerequisites
- Node.js 20+
- npm 10+

### Installation

```bash
# Clone the repository
git clone <repo-url> pixelforge
cd pixelforge

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

---

## 🧪 Development

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with HMR |
| `npm run build` | TypeScript check + Vite production build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run oxlint code analysis |

### State Management

All application state is managed through Zustand stores:

```typescript
// Example: Accessing assets
import { useAssetStore } from '@/stores/useAssetStore'

function MyComponent() {
  const assets = useAssetStore((state) => state.assets)
  const filteredAssets = useAssetStore((state) => state.getFilteredAssets())
  // ...
}
```

---

## 📊 Mock Data

The application uses comprehensive mock data that simulates:
- 15 game assets across 7 categories
- 4 themed collections
- 6 generation history entries with various statuses
- Realistic usage statistics and activity feed

All data utilities are in `src/data/mockData.ts` and can be easily replaced with real API calls.

---

## 🔮 Future Enhancements

- [ ] Real AI model integration (DALL-E, Stable Diffusion, custom models)
- [ ] Batch generation with queue management
- [ ] Asset versioning and history
- [ ] Direct in-app image editor
- [ ] Team collaboration and sharing
- [ ] Export presets (Unity, Unreal Engine, Godot formats)
- [ ] AI upscaling and style transfer
- [ ] Marketplace for asset trading

---

## 📄 License

MIT © PixelForge Studio

---

<p align="center">
  Built with ❤️ and ⚡ by PixelForge Studio
</p>
