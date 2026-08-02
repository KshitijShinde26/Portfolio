# 🪐 Interactive Java & AI Developer Portfolio

<div align="center">

### Building Intelligent, Scalable & Delightful Full Stack Solutions

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://framer.com/motion)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)

<p align="center">
  <a href="https://your-portfolio-demo.vercel.app">
    <img src="https://img.shields.io/badge/Live_Demo-⚡-brightgreen?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
  </a>
  <a href="https://github.com/KshitijShinde26/Portfolio">
    <img src="https://img.shields.io/badge/Repository-⭐-blue?style=for-the-badge&logo=github&logoColor=white" alt="Repository" />
  </a>
  <a href="https://github.com/KshitijShinde26/Portfolio/blob/main/LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-purple?style=for-the-badge" alt="License" />
  </a>
</p>

</div>

---

## 📖 About This Portfolio

Welcome to my personal portfolio workspace! This codebase holds the implementation of my interactive, dark-theme portfolio website. It showcases my credentials, projects, dynamic skills, verified certifications, real-time coding achievements, and professional background.

Unlike static websites, this portfolio offers an immersive interface. Key highlights include an **integrated AI Chat Assistant** that answers questions about my skills and experience, a global **Command Palette** navigation framework, and live **GitHub analytics widgets** demonstrating active platform contributions.

---

## 🛠️ Tech Stack

The architecture is built on top of modern development, building, and deployment tools to guarantee sub-second load times and a highly responsive design.

| Layer | Technologies | Description |
| :--- | :--- | :--- |
| **Frontend** | `React.js`, `TypeScript`, `Tailwind CSS`, `Framer Motion` | Reactive component structures, strict type checks, custom tailwind styles, and fluid spring-physics layouts. |
| **Animations** | `GSAP`, `Framer Motion`, Custom Canvas Effects | Micro-interactions, animated entries, smooth scrolling, and dynamic glow lines. |
| **Icons** | `Lucide React`, `React Icons` | Lightweight, scalable vector icons styled inline for dark-mode aesthetics. |
| **Development**| `Vite`, `npm`, `Oxlint` | Fast Hot Module Replacement (HMR) server and optimized builds with linting. |
| **Deployment** | `Vercel` | Fully integrated automated CI/CD pipeline linked with the GitHub repository. |
| **Version Control**| `Git`, `GitHub` | Source tracking, semantic commits, and pull-request verification workflows. |

---

## ✨ Features

- 🤖 **Interactive AI Assistant**: Ask questions directly to an embedded chatbot powered by AI context models.
- ⌨️ **Global Command Palette (`Ctrl/Cmd + K`)**: Instant search and navigation triggers for quick accessibility.
- 📱 **Fully Responsive Layout**: Designed first for mobile screens up to 4K ultra-wide monitors.
- 🌌 **Premium Dark Theme**: Sleek background gradients, grid overlays, and soft neon glows that protect recruiters' eyes.
- 📈 **Coding Profiles & Analytics**: Real-time stats display for LeetCode, CodeChef, and GitHub contributions.
- 📜 **Interactive Experience Timeline**: A clean, animated history timeline highlighting education and professional milestones.
- 🏆 **Certifications Showcase**: Tabbed listing of credential IDs and issuing organizations.
- 📄 **Direct Resume Download**: Integrated one-click CV access for quick recruitment offline.
- 📧 **Encrypted Contact Form**: Secure layout for clients or recruiters to initiate direct conversations.
- ⚡ **SEO & Performance Optimized**: High Lighthouse scores, optimized asset paths, and zero clutter.

---

## 📂 Folder Structure

The portfolio uses a structured layout separating visual components from core global configurations:

```text
Portfolio/
├── public/                  # Static assets distributed with builds
│   ├── favicon.svg          # Portfolio browser icon
│   ├── icons.svg            # Custom SVG sprite layouts
│   ├── photo.png            # Profile portrait image
│   └── resume.pdf           # Professional resume document
├── src/                     # Source folder
│   ├── components/          # Reusable UI component modules
│   │   ├── About.tsx        # Story, vision, and core narrative section
│   │   ├── AiAssistant.tsx  # Interactive AI Chat Agent layout
│   │   ├── BackgroundEffect.tsx # Canvas/SVG animation and ambient effects
│   │   ├── Certifications.tsx  # Dynamic lists of course credentials
│   │   ├── CodingStats.tsx  # Problem-solving stats on competitive websites
│   │   ├── CommandPalette.tsx # Command launcher palette overlay
│   │   ├── Contact.tsx      # Contact inputs and socials
│   │   ├── EasterEgg.tsx    # Interactive hidden developer features
│   │   ├── FeaturedProject.tsx # Showcased software layouts
│   │   ├── GithubDashboard.tsx # Real-time Git contribution boards
│   │   ├── Hero.tsx         # Greeting screen, headline, CTA buttons
│   │   ├── LoadingScreen.tsx # Page preloading loader
│   │   ├── Navbar.tsx       # Floating header navigation
│   │   ├── NotFound.tsx     # Custom 404 error page layout
│   │   ├── Skills.tsx       # Domain tags and tool grids
│   │   └── Timeline.tsx     # Experience & career roadmap list
│   ├── App.tsx              # Root component routing and layout structure
│   ├── index.css            # Custom CSS rules, fonts, and Tailwind utilities
│   └── main.tsx             # Application DOM entrypoint
├── index.html               # Main template HTML wrapper
├── package.json             # Build commands and package configurations
├── tsconfig.json            # Base configuration for compiler options
└── vite.config.ts           # Bundler plugins & options pipeline
```

---

## 🚀 Installation & Setup

Get this repository running locally on your device in a few steps:

### 1. Clone the Repository
```bash
git clone https://github.com/KshitijShinde26/Portfolio.git
cd Portfolio
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173` to see your changes locally.

### 4. Build Production Bundle
```bash
npm run build
```
The compiled files ready for server deployment will be stored in the `/dist` directory.

---

## 📸 Screenshots

<details>
<summary>🔍 Click to view Home / Hero Section</summary>

### Home Page
![Home Page Placeholder](https://placehold.co/1200x600/0f172a/3b82f6?text=Home+Page+-+Kshitij+Shinde+Portfolio)

</details>

<details>
<summary>🔍 Click to view About Section</summary>

### About Section
![About Page Placeholder](https://placehold.co/1200x600/0f172a/3b82f6?text=About+Section+-+Engineering+with+Purpose)

</details>

<details>
<summary>🔍 Click to view Projects Showcase</summary>

### Projects Section
![Projects Page Placeholder](https://placehold.co/1200x600/0f172a/3b82f6?text=Projects+Showcase+-+Full+Stack+Architecture)

</details>

<details>
<summary>🔍 Click to view Contact Section</summary>

### Contact Page
![Contact Page Placeholder](https://placehold.co/1200x600/0f172a/3b82f6?text=Contact+Form+-+Secure+Connections)

</details>

---

## ⚡ Performance

This website maintains optimal web vital benchmarks:
* **Fully Responsive**: Verified layouts across iPhone, iPad, Android, and ultra-wide displays.
* **Highly Optimized**: Small dependency footprints, lightweight icons, and code modularity.
* **Accessible (A11y)**: Built with proper contrast ratios and keyboard navigability.
* **Fast Loading**: Compiles static distribution sheets using Vite in milliseconds.

---

## ⚙️ Customization

Customize this portfolio to reflect your own background easily:

* **Change Personal Details**:
  * Open [About.tsx](file:///d:/Portfolio/src/components/About.tsx) and [Hero.tsx](file:///d:/Portfolio/src/components/Hero.tsx) to modify the heading titles, vision copy, and taglines.
  * Adjust social configurations and email directly inside [Contact.tsx](file:///d:/Portfolio/src/components/Contact.tsx).

* **Update Projects**:
  * Open [FeaturedProject.tsx](file:///d:/Portfolio/src/components/FeaturedProject.tsx) and edit the `techStack`, `metrics`, or descriptions array contents with details of your software.

* **Replace Profile Image**:
  * Save your square portrait image as `photo.png` and replace the existing placeholder located in `public/photo.png`.

* **Update Resume**:
  * Export your resume as a PDF file, name it `resume.pdf`, and replace the current copy inside `public/resume.pdf`.

* **Modify Color Themes**:
  * Global themes, animations, and shadows are configured inside [index.css](file:///d:/Portfolio/src/index.css). Adjust theme colors here using CSS variables.

---

## 🌐 Deployment

Deploying your portfolio on Vercel is extremely straightforward:

### Deploy using Vercel Dashboard (Recommended)
1. Commit all customization edits and push your changes to your GitHub repository.
2. Sign in to the [Vercel Dashboard](https://vercel.com).
3. Click **Add New Project** and import your portfolio repository.
4. Set the Build Command configuration as:
   * **Framework Preset**: `Vite`
   * **Build Command**: `npm run build`
   * **Output Directory**: `dist`
5. Click **Deploy**. Vercel will build and assign a production URL automatically.

---

## 🤝 Connect With Me

Let's build something scalable together! Feel free to reach out via any of the channels below:

<p align="left">
  <a href="https://your-portfolio-demo.vercel.app">
    <img src="https://img.shields.io/badge/Portfolio-⚡-brightgreen?style=for-the-badge&logo=google-chrome&logoColor=white" alt="Portfolio" />
  </a>
  <a href="https://linkedin.com/in/kshitij">
    <img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
  <a href="https://github.com/KshitijShinde26">
    <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
  </a>
  <a href="https://leetcode.com/u/KshitijShinde26">
    <img src="https://img.shields.io/badge/LeetCode-FFA116?style=for-the-badge&logo=leetcode&logoColor=white" alt="LeetCode" />
  </a>
  <a href="mailto:kshitijshinde.contact@gmail.com">
    <img src="https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" />
  </a>
</p>

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
