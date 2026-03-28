# Yatin I. Deokar – Portfolio Website

Professional portfolio website for **Yatin I. Deokar** — Senior Flutter Engineer | AI-Driven Mobile Architect | Team Lead.

## 🚀 Live Demo

[https://yatin-deokar-portfolio.netlify.app/](https://yatin-deokar-portfolio.netlify.app/)

## ✨ Features

- **Premium Design** – Apple-inspired, clean, minimal UI with dark + light theme
- **AI Innovation Showcase** – Prominent section highlighting Unity AI Agent & automation work
- **Impact Metrics** – Animated counters for executive-level impact visualization
- **Responsive** – Fully optimized for desktop, tablet, and mobile
- **SEO Optimized** – Meta tags, OpenGraph, structured data, sitemap
- **ATS-Friendly** – Semantic HTML structure for applicant tracking systems
- **Fast Loading** – Pure HTML/CSS/JS, no framework overhead
- **Accessible** – ARIA labels, keyboard navigation, reduced motion support

## 📁 Project Structure

```
├── index.html        # Main HTML file with all sections
├── styles.css        # Complete design system with themes
├── script.js         # Theme toggle, animations, navigation
├── favicon.svg       # "YD" branded favicon
├── sitemap.xml       # SEO sitemap
├── robots.txt        # Search engine crawler rules
└── README.md         # This file
```

## 🛠 Deployment on GitHub Pages

### Option 1: Direct Deploy

1. Create a new GitHub repository named `yatindeokar.github.io`
2. Push all files to the `main` branch:

```bash
git init
git add .
git commit -m "Initial portfolio deploy"
git branch -M main
git remote add origin https://github.com/yatindeokar/yatindeokar.github.io.git
git push -u origin main
```

3. Go to **Settings → Pages → Source** and select `main` branch
4. Your site will be live at `https://yatindeokar.github.io`

### Option 2: Deploy from Subdirectory

1. Push to any repository
2. In **Settings → Pages**, configure the source branch and root directory

## 📝 Customization

### Add Your Resume
Place your resume PDF in the project root and update the download link in `index.html`:

```html
<a href="Yatin_Deokar_Resume.pdf" class="btn btn-primary" download>
```

### Add Your Photo
Replace the avatar placeholder in `index.html` with your photo:

```html
<div class="avatar-placeholder">
  <img src="your-photo.jpg" alt="Yatin I. Deokar" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">
</div>
```

### Update Links
- Update LinkedIn URL in the hero section and contact section
- Update GitHub URL if different
- Update email address in the contact section
- Update OpenGraph URLs in the `<head>` section

## 🎨 Design Tokens

The website uses CSS custom properties for easy theming:

| Token | Dark Theme | Light Theme |
|-------|-----------|-------------|
| `--accent-primary` | `#7c5cfc` | `#6040e0` |
| `--accent-secondary` | `#00d4aa` | `#00b894` |
| `--accent-tertiary` | `#ff6b9d` | `#e84393` |
| `--bg-primary` | `#0a0a0f` | `#fafafa` |

## 📊 Performance Target

- Lighthouse Performance: 90+
- Lighthouse Accessibility: 95+
- Lighthouse SEO: 100
- First Contentful Paint: < 1.5s

## 📄 License

© 2026 Yatin I. Deokar. All rights reserved.
