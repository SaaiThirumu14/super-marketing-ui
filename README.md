# Super Marketing Website

A premium, multi-page marketing website built with Next.js 15, featuring stunning animations, gradient themes, and interactive components.

## 🚀 Features

- **Multi-page Architecture**: Home, Features, Gallery, Testimonials, and Contact pages
- **Premium Animations**: Framer Motion powered animations throughout
- **Gradient Theme**: Beautiful gradient backgrounds with interactive mouse effects
- **Responsive Design**: Fully responsive across all devices
- **Interactive Components**:
  - Animated text with stagger effects
  - Scroll-reveal paragraphs
  - Interactive Bento Grid gallery
  - Marquee reviews
  - Smoke particle effects
  - Gradient backgrounds with mouse tracking

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Font**: Inter (Google Fonts)

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🎨 Pages

### Home (`/`)
- Hero section with animated text
- Features showcase
- Customer reviews marquee
- Call-to-action section

### Features (`/features`)
- Detailed feature cards with icons
- Hover effects and animations
- Comprehensive feature descriptions

### Gallery (`/gallery`)
- Interactive Bento Grid layout
- Image and video support
- Hover effects with overlay information

### Testimonials (`/testimonials`)
- Customer reviews in marquee format
- Statistics showcase
- Featured testimonial
- Dual-direction scrolling reviews

### Contact (`/contact`)
- Contact form with validation
- Contact information cards
- Interactive smoke effect demonstration
- Responsive layout

## 🎯 Key Components

### UI Components (`src/components/ui/`)
- `animated-text.tsx` - Text animation with stagger effects
- `gradient-background.tsx` - Interactive gradient background
- `navigation.tsx` - Responsive navigation with mobile menu
- `scroll-reveal.tsx` - Scroll-based text reveal animations
- `fade-in.tsx` - Fade-in animations with stagger support
- `marquee.tsx` - Scrolling marquee for reviews
- `smoke-effect.tsx` - Interactive particle smoke effect
- `interactive-bento-gallery.tsx` - Bento grid layout for media
- `animated-outlined-block.tsx` - Gradient border blocks

## 🎨 Design Features

- **Glassmorphism**: Frosted glass effects throughout
- **Gradient Accents**: Blue to purple gradient theme
- **Smooth Animations**: 60fps animations with Framer Motion
- **Interactive Elements**: Hover states and micro-interactions
- **Dark Theme**: Premium dark mode design

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔧 Customization

### Colors
Edit `app/globals.css` to customize the color scheme and gradient animations.

### Components
All components are modular and can be easily customized in `src/components/ui/`.

### Content
Update page content in respective files under `app/` directory.

## 🌐 Deployment

The site is ready to deploy on Vercel, Netlify, or any platform supporting Next.js.

```bash
# Build the project
npm run build

# The output will be in the .next folder
```

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

For questions or support, please visit the contact page or reach out through the form.

---

Built with ❤️ using Next.js and Framer Motion
