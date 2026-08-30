# Harsh Pandey — "The Dual World // From Real Life to Digital" Portfolio

> **"Building. Learning. Moving Forward."**  
> An experimental, high-end personal portfolio website showcasing the journey of **Harsh Pandey** (Second-year B.Tech CSE student at Lovely Professional University, aspiring cybersecurity engineer, and state-level athlete).

---

## 🌟 Live Preview & Local Development

### Run Local Server:
```bash
# Using Python 3 built-in server:
python3 -m http.server 3000
```
Open **`http://localhost:3000`** in your browser.

---

## 🛠️ How to Customize & Maintain

### 1. Adding a New Project:
Open [`js/projects-data.js`](./js/projects-data.js) and add an entry:
```javascript
{
  id: "04",
  title: "My New Project Name",
  status: "COMPLETED", // or "IN ACTIVE R&D" / "IN CONCEPTION"
  statusType: "completed", // "completed" | "rd" | "conception"
  description: "Short description of what the project does.",
  focus: "Core engineering focus or architectural highlight",
  techStack: ["C++", "Python", "PostgreSQL"],
  githubUrl: "https://github.com/Harsh-Pandey-2007/repo-name",
  demoUrl: "https://live-demo.com",
  featured: true
}
```

### 2. Updating Resume & Credentials:
- To update the resume modal text: edit the `#resume-modal` section in [`index.html`](./index.html).
- To update the downloadable PDF: replace [`assets/Harsh_Pandey_Resume.pdf`](./assets/Harsh_Pandey_Resume.pdf).

### 3. Updating Skills:
- Open [`index.html`](./index.html) and update the skills cluster under Section `04 // WHAT I BUILD WITH`.
- Update [`js/skills-constellation.js`](./js/skills-constellation.js) relationship mapping if new technologies are added.

---

## 🚀 One-Click Deployment Guide (Vercel, GitHub Pages & Firebase)

### 1. ⚡ Vercel Deployment (Instant Global CDN)
Pre-configured with [`vercel.json`](./vercel.json).

1. Push your repository to GitHub: `https://github.com/Harsh-Pandey-2007/portfolio`
2. Go to [vercel.com](https://vercel.com) > Click **"Add New Project"**.
3. Import your repository.
4. Framework Preset: **Other** / Root Directory: `./`
5. Click **"Deploy"** — your portfolio is live worldwide with SSL in under 30 seconds!

---

### 2. 🐙 GitHub Pages Deployment
1. Go to your repository on GitHub: `Settings` > `Pages`.
2. Source: **Deploy from a branch** > Branch: `main` / `root`.
3. Click **Save** — GitHub Pages will deploy your site at `https://harsh-pandey-2007.github.io/portfolio/`.

---

### 3. 🔥 Firebase Hosting Deployment
Pre-configured with [`firebase.json`](./firebase.json) and [`.firebaserc`](./.firebaserc).

```bash
# 1. Login to Firebase
npx firebase-tools login

# 2. Deploy to Firebase Hosting
npx firebase-tools deploy
```

---

## 📦 Project Structure

```
portfolio/
├── index.html                  # Semantic HTML5, SEO metadata, JSON-LD Schema, Resume modal
├── css/
│   ├── main.css                # Base design system tokens, typography, skip link
│   ├── components.css          # Dual World layout, Resume modal, Project filters, HUD cards
│   └── animations.css          # Keyframes, continuous path sweeps, reduced-motion
├── js/
│   ├── projects-data.js        # Configurable projects data store (easy to add new projects)
│   ├── projects-dock.js        # Dynamic project rendering & filter tabs
│   ├── webgl-track.js          # Continuous path canvas engine with visibility lifecycle
│   ├── story-canvas.js         # 5-phase "The Mindset" wave morphing canvas
│   ├── skills-constellation.js # Interactive technical ecosystem & relationship highlighter
│   ├── security-telemetry.js   # Clean defensive network architecture visualizer
│   ├── contact.js              # Copy-to-clipboard HUD toast controller
│   └── main.js                 # App controller, navigation spy, modal manager, live clock
├── assets/
│   ├── Harsh_Pandey_Resume.pdf # Authentic downloadable PDF CV
│   ├── favicon.svg             # Dual World SVG favicon
│   └── og-image.svg            # OpenGraph visual share card
├── vercel.json                 # Vercel CDN & security headers configuration
├── firebase.json               # Firebase Hosting configuration
└── package.json                # NPM configuration
```

---

## 📬 Verified Contact Information

- **Name**: Harsh Pandey
- **Email**: [pandeyharshvij@gmail.com](mailto:pandeyharshvij@gmail.com)
- **Phone**: +91 9792521629
- **GitHub**: [https://github.com/Harsh-Pandey-2007](https://github.com/Harsh-Pandey-2007)
- **LinkedIn**: [https://www.linkedin.com/in/harshpandey9792/](https://www.linkedin.com/in/harshpandey9792/)
- **Institution**: Lovely Professional University (B.Tech CSE, 2025–2029, 2nd Year)

