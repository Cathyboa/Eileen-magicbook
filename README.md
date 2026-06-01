# Beneath the Moonlit Veil - Fantasy Author Website

A professional, cinematic fantasy author landing page for young adult readers. Built with **Next.js 14**, **Tailwind CSS**, and **Framer Motion**.

## Project Overview

This is a modern fantasy author website designed for the novel "Beneath the Moonlit Veil" by Ava Larkspur. The site features an immersive, magical atmosphere inspired by Studio Ghibli, Harry Potter, and indie fantasy novels.

## 🎨 Features

### Core Pages
- **Home** - Hero section with book introduction and call-to-action
- **World Map** - Interactive, explorable fantasy world with 5 major locations
- **Contact** - Professional contact form with email validation
- **Navigation** - Responsive sticky header with mobile menu

### Home Page Sections
- ✨ **Hero Section** - Captivating title and navigation
- 📖 **Book Cover** - Professional 3D-style book cover design
- 🌍 **World Overview** - About the realm of Aravelle
- 👥 **Character Cards** - Main characters with descriptions
- ✨ **Magic System** - Detailed magic mechanics and lore
- 🎬 **Teaser Section** - Video placeholder
- 📬 **Newsletter** - Email subscription form
- 👤 **Author Bio** - Author introduction and contact CTA
- 🔗 **Footer** - Navigation links and social media

### Interactive Features
- **World Map Component** - SVG-based interactive map with location details
- **Contact Form** - Form validation and submission handling
- **Smooth Animations** - Framer Motion animations throughout
- **Particle Effects** - Magical glowing particles in background

## 🎯 SEO & Social Features

- ✅ **Meta Tags** - Comprehensive meta descriptions and keywords
- ✅ **Open Graph** - Social media sharing preview cards
- ✅ **Twitter Card** - Custom Twitter/X sharing format
- ✅ **JSON-LD Schema** - Structured data for search engines
- ✅ **Sitemap** - XML sitemap for SEO
- ✅ **Robots.txt** - Crawler directives
- ✅ **Canonical URLs** - Proper URL canonicalization
- ✅ **Responsive Design** - Mobile-first, fully responsive

## 🎨 Design System

### Color Palette
- **Primary Dark**: `#08132c` (Midnight Blue)
- **Accent Gold**: `#f0c96b` (Aurum)
- **Light Blue**: `#a8d1ff` (Starlight)
- **Text**: `#d9e2ff` (Lunar)

### Typography
- **Display**: Cinzel (serif)
- **Body**: Inter (sans-serif)

### Effects
- Glowing shadows
- Magical particle animations
- Smooth scroll behavior
- Drift animations

## 📦 Tech Stack

- **Framework**: Next.js 14 (React 18.3)
- **Styling**: Tailwind CSS 3.4
- **Animations**: Framer Motion 11
- **Language**: TypeScript
- **Fonts**: Google Fonts (Cinzel, Inter)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000 in your browser
```

### Build for Production

```bash
npm run build
npm run start
```

### Lint & Format

```bash
npm run lint
```

## 📁 Project Structure

```
app/
├── components/
│   ├── Navigation.tsx       # Header with mobile menu
│   ├── BookCover.tsx        # 3D book cover component
│   ├── WorldMapComponent.tsx # Interactive map
│   └── ContactForm.tsx      # Contact form component
├── contact/
│   └── page.tsx            # Contact page
├── world-map/
│   └── page.tsx            # World map page
├── page.tsx                # Home page
├── layout.tsx              # Root layout with metadata
├── globals.css             # Global styles
├── sitemap.ts              # SEO sitemap
└── robots.ts               # Robots.txt

public/
├── favicon.ico
└── og-image.jpg (placeholder)

tailwind.config.ts          # Tailwind configuration
tsconfig.json               # TypeScript configuration
next.config.mjs             # Next.js configuration
postcss.config.js           # PostCSS configuration
```

## 🎯 Audience

**Target**: Young adult fantasy readers (16-35 years old)
- Fans of emotional storytelling
- Fantasy lovers who enjoy indie authors
- Readers interested in magic systems and world-building
- Community-focused readers

## ✨ Customization Guide

### Add Author Information
Update the author name in:
- `app/layout.tsx` (JSON-LD schema)
- `app/page.tsx` (Author section)
- `tailwind.config.ts` (if needed)

### Update Book Cover
Replace the `BookCover.tsx` component with actual cover image

### Add Book Preview/Teaser
Update the teaser section in `app/page.tsx` with embedded YouTube or Vimeo

### Configure Social Links
Update footer links in `app/page.tsx` and `Navigation.tsx`

### Change Color Scheme
Update color values in `tailwind.config.ts`:
- `midnight` - Primary dark color
- `aurum` - Primary accent
- `starlight` - Secondary accent
- `lunar` - Primary text

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## ⚡ Performance

- Optimized images (next/image when using real images)
- Code splitting
- Lazy loading components
- CSS minification
- JavaScript optimization

## 📝 License

© 2026 Beneath the Moonlit Veil. All rights reserved.

## 🤝 Support

For questions or collaboration, contact the author through the contact page.
