# 3D Interactive Portfolio - Yevhenii Kravchuk

A futuristic, interactive CV/portfolio website featuring animated particle systems, smooth scroll animations, and a modern dark theme with neon accents.

## Overview

This is a one-page interactive portfolio designed for a Full-Stack Developer & Data Scientist specializing in Python, Data Science, and LLM/AI technologies. The website features:

- **3D Animated Hero Section**: Custom canvas-based particle system with animated connections
- **Smooth Scroll Animations**: Framer Motion powered entrance animations
- **Interactive Skills Cards**: Hover effects with 3D transforms
- **Project Showcase**: Detailed project cards with role and outcome highlights
- **Floating Contact Panel**: Slide-in panel with social links and CV download
- **Responsive Design**: Mobile-friendly layout

## Tech Stack

### Frontend
- **React 19**: Modern UI library
- **Framer Motion 11**: Smooth animations and transitions
- **Lucide React**: Modern icon library
- **Space Grotesk Font**: Professional typography
- **Custom Canvas Animation**: Pure JavaScript particle system

### Styling
- **CSS3**: Custom styling with CSS variables
- **Responsive Grid**: Mobile-first approach
- **Animations**: CSS keyframes + Framer Motion

## Design Features

### Color Palette
- **Background**: #0e0e0e (Very dark)
- **Secondary Background**: #1a1a1a
- **Accent Cyan**: #00eaff (Neon cyan)
- **Accent Magenta**: #ff00d4 (Neon magenta)
- **Text Primary**: #ffffff
- **Text Secondary**: #a0a0a0

### Typography
- **Font Family**: Space Grotesk
- **Weights**: 300 (Light), 400 (Regular), 500 (Medium), 600 (Semi-bold), 700 (Bold)

## Structure

```
/app/frontend/src/
├── components/
│   ├── Hero3D.jsx          # Animated hero with particle system
│   ├── About.jsx           # About section with stats
│   ├── Skills.jsx          # Interactive skill cards
│   ├── Projects.jsx        # Project showcase
│   ├── ContactPanel.jsx    # Floating contact panel
│   └── Footer.jsx          # Minimal footer
├── styles/
│   ├── Hero3D.css
│   ├── About.css
│   ├── Skills.css
│   ├── Projects.css
│   ├── ContactPanel.css
│   └── Footer.css
├── App.js                  # Main app component
├── App.css                 # Global styles
└── index.css               # Base styles
```

## Sections

### 1. Hero Section
- Full-viewport animated canvas with particle network
- 100 animated particles with dynamic connections
- Central animated mesh simulation
- Name, title, and location info
- Scroll indicator
- Smooth fade-in animation

### 2. About Me
- Professional introduction
- Experience stats (5+ Years, 50+ Projects, 10+ AI Integrations)
- Hover effects on stat cards with gradient borders

### 3. Skills & Expertise
Four skill categories with interactive cards:
- **Front-end**: HTML5, CSS3, JavaScript, React, Three.js, Framer Motion, Tailwind CSS
- **Back-end**: Node.js, Python, Django, Flask, FastAPI, REST APIs, GraphQL
- **Data Science**: Python, Pandas, NumPy, Scikit-learn, TensorFlow, Data Visualization
- **AI & LLM**: Prompt Engineering, Fine-tuning, RAG Systems, LangChain, OpenAI

### 4. Featured Projects
Three example projects:
1. **AI-Powered Content Generator** - GPT-4 integration with LangChain
2. **Predictive Analytics Dashboard** - ML-powered data visualization
3. **Interactive 3D Product Showcase** - Three.js e-commerce experience

### 5. Contact Panel
Floating toggle button that opens a slide-in panel with:
- Email address
- LinkedIn profile
- GitHub profile
- CV download link

### 6. Footer
Minimal footer with animated heart icon

## Customization Guide

To update with your real information:

### Personal Information
**File**: `/app/frontend/src/components/Hero3D.jsx`
```jsx
<h1 className="hero-title">
  <span className="name-highlight">Your Name Here</span>
</h1>
<p className="hero-subtitle">Your Title Here</p>
<span className="info-item">Your Age</span>
<span className="info-item">Your Location</span>
```

### About Section
**File**: `/app/frontend/src/components/About.jsx`
- Replace paragraph text with your bio
- Update stat numbers (Years, Projects, Integrations)

### Projects
**File**: `/app/frontend/src/components/Projects.jsx`
```javascript
const projectsData = [
  {
    title: 'Your Project Name',
    description: 'Your project description',
    technologies: ['Tech1', 'Tech2'],
    role: 'Your role',
    outcome: 'Project outcome',
    color: 'cyan' // or 'magenta'
  }
];
```

### Contact Links
**File**: `/app/frontend/src/components/ContactPanel.jsx`
```javascript
const contactLinks = [
  {
    href: 'mailto:your.email@example.com',
    value: 'your.email@example.com',
  },
  // Update LinkedIn, GitHub URLs
];
```

### Skills
**File**: `/app/frontend/src/components/Skills.jsx`
```javascript
const skillsData = [
  {
    category: 'Your Category',
    skills: ['Skill1', 'Skill2', ...],
    description: 'Your description'
  }
];
```

## Performance

- **Canvas Animation**: 60fps particle system with 100 particles
- **Lazy Loading**: Sections animate on scroll into view
- **Intersection Observer**: Efficient scroll detection
- **Hardware Acceleration**: CSS transforms and opacity
- **Bundle Size**: ~500KB (optimized with code splitting)

## Animation Details

### Canvas Particle System
- 100 particles with random positions and velocities
- Dynamic connection lines between nearby particles
- Central animated mesh with 6 orbiting glows
- Radial gradients for particle glow effects
- Edge wrapping for continuous motion

### Scroll Animations
- Intersection Observer triggers at 10-20% visibility
- Staggered delays for card grids
- Fade-in + translateY combinations
- Spring physics for contact panel

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility Features

- Semantic HTML5 structure
- Proper heading hierarchy (h1 → h2 → h3)
- Keyboard navigation support
- Focus states on all interactive elements
- ARIA labels on icon-only buttons
- Sufficient color contrast (WCAG AA compliant)

## Development

### Running Locally
```bash
# Frontend is already running on http://localhost:3000
# To restart:
sudo supervisorctl restart frontend

# To view logs:
tail -f /var/log/supervisor/frontend.out.log
```

### File Structure
- **Components**: Modular React components
- **Styles**: Co-located CSS files with components
- **No Backend**: Frontend-only static site

## Deployment Options

This portfolio can be deployed to:

1. **Vercel** (Recommended)
   ```bash
   npm install -g vercel
   cd /app/frontend
   vercel --prod
   ```

2. **Netlify**
   - Connect GitHub repo
   - Build command: `yarn build`
   - Publish directory: `build`

3. **GitHub Pages**
   - Add `"homepage"` to package.json
   - Deploy with `gh-pages` package

4. **AWS S3 + CloudFront**
   - Build: `yarn build`
   - Upload `build/` to S3 bucket
   - Configure CloudFront distribution

## Future Enhancements

Potential improvements you can make:

1. **Content Additions**
   - Blog/articles section
   - Certifications showcase
   - Testimonials section
   - Timeline/experience visualization

2. **Technical Enhancements**
   - Upgrade to Three.js for true 3D models
   - Add page transitions with React Router
   - Implement contact form with backend
   - Add CMS for easy content updates

3. **Features**
   - Dark/light theme toggle
   - Language switcher (i18n)
   - Project detail pages
   - PDF CV generator
   - Analytics integration

4. **Optimizations**
   - Image optimization (if adding images)
   - PWA capabilities
   - SEO improvements
   - Performance monitoring

## Troubleshooting

### Canvas not rendering
- Check browser console for errors
- Verify canvas ref is properly connected
- Ensure useEffect cleanup is working

### Animations not triggering
- Check Intersection Observer support
- Verify threshold values
- Check scroll behavior

### Contact panel not opening
- Verify Framer Motion AnimatePresence
- Check z-index stacking
- Verify click handlers

## Credits

- **Developer**: Yevhenii Kravchuk
- **Design**: Custom futuristic design inspired by modern tech portfolios
- **Icons**: Lucide React icon library
- **Fonts**: Space Grotesk from Google Fonts
- **Animation**: Framer Motion library
- **Inspiration**: Reference site - mattwilldev.com

## License

Personal portfolio - All rights reserved © 2025 Yevhenii Kravchuk

---

**Built with** ❤️ **using React, Framer Motion, and Canvas API**

**View Live**: http://localhost:3000
