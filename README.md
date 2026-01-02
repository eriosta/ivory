# Ivory Jewelry - Landing Page

A beautiful, modern landing page for Ivory Jewelry - a handcrafted fine jewelry business.

![Ivory Jewelry](https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80)

## ✨ Features

- **Modern Design** - Elegant, luxurious aesthetic with ivory, cream, tan, and rose gold color palette
- **Fully Responsive** - Optimized for mobile, tablet, and desktop devices
- **Smooth Animations** - Beautiful scroll-triggered animations using Framer Motion
- **TypeScript** - Full type safety throughout the codebase
- **Fast Performance** - Built with Vite for lightning-fast development and builds
- **SEO Ready** - Semantic HTML with proper meta tags
- **Netlify Optimized** - Ready to deploy with included configuration

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations

## 📦 Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd ivory-jewelry

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🚀 Deployment to Netlify

### Option 1: Connect Git Repository
1. Push this code to a GitHub/GitLab/Bitbucket repository
2. Log in to [Netlify](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your repository
5. Build settings are auto-detected from `netlify.toml`
6. Click "Deploy"

### Option 2: Manual Deploy
1. Run `npm run build`
2. Drag and drop the `dist` folder to Netlify

## 📁 Project Structure

```
ivory-jewelry/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── hooks/
│   │   │   └── useInView.ts
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Collections.tsx
│   │   ├── Featured.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Instagram.tsx
│   │   ├── Newsletter.tsx
│   │   └── Footer.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.ts
├── tsconfig.json
├── netlify.toml
└── README.md
```

## 🎨 Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Ivory | `#FFFDF9` - `#FAE9C8` | Backgrounds |
| Cream | `#FFFBF2` - `#F5E6D3` | Section backgrounds |
| Tan | `#D4BC84` - `#6B5A34` | Text, borders |
| Rose Gold | `#E8A999` - `#B76E79` | Accents, CTAs |

## 📝 Typography

- **Display Font**: Cormorant Garamond - Elegant serif for headings
- **Body Font**: Lato - Clean sans-serif for body text

## 🔧 Customization

### Changing Colors
Edit `tailwind.config.js` to modify the color palette:

```js
colors: {
  ivory: { ... },
  cream: { ... },
  rosegold: { ... },
  tan: { ... },
}
```

### Updating Content
Each section component in `/src/components/` contains its own content arrays that can be easily modified.

### Replacing Images
The current images are from Unsplash. Replace the URLs in each component with your own images.

## 📱 Sections

1. **Hero** - Full-screen intro with headline and CTAs
2. **About** - Story and values with image grid
3. **Collections** - Showcase of jewelry collections
4. **Featured** - Featured products grid
5. **Testimonials** - Customer reviews carousel
6. **Instagram** - Social media feed
7. **Newsletter** - Email subscription
8. **Footer** - Links and social media

## 📄 License

This project is private and intended for Ivory Jewelry business use.

---

Made with ❤️ for Ivory Jewelry
