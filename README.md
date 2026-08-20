# PawsitiveCare Main Website

> **Official Public Presentation & Web Platform for PawsitiveCare — Web-Based Pet Management System Using Dog Nose Print and Cat Face Recognition for The Fur Club Pet Station**

[![React](https://img.shields.io/badge/Frontend-React_18-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Build_Tool-Vite_7-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Styling-Tailwind_CSS_v4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Lucide React](https://img.shields.io/badge/Icons-Lucide_React-FF7218)](https://lucide.dev/)

---

## Executive Overview

This repository contains the source code for the **official PawsitiveCare main website**. PawsitiveCare is a web-based pet management system developed for **The Fur Club Pet Station** in San Juan City, Metro Manila.

The system digitizes manual pet care operations across **grooming**, **pet hotel**, and **daycare** services by centralizing pet records, appointment scheduling, digital assessment logs, internal payment recording, and species-adaptive identity verification into a unified platform.

---

## Featured Platform Modules

The main website presents comprehensive interactive showcases of the PawsitiveCare system:

- **Hero & System Introduction:** Features tagline badges, species-adaptive verification indicators, and quick action triggers.
- **Foundation & Platform Overview:** Centralized pet management presentation and core system highlights.
- **Biometric Core Engine:** Full-width interactive `ScrollExpand` showcase detailing the **Species-Adaptive Pet Identification** module (Dog Nose Print Recognition & Cat Facial Recognition via Siamese Neural Network + EfficientNetV2B0).
- **Verification Workflow:** Four-step identity verification process (Photo Capture, Feature Extraction, Similarity Score, Profile Match).
- **System Core Capabilities Grid:** Showcases Pet Records, Appointment Scheduling, Internal Payment Recording, Configurable Inventory Management, Role-Based Access Control (RBAC), and PowerSync Offline Data Synchronization.
- **Target Pilot Partner Showcase:** Case study highlighting **The Fur Club Pet Station** in San Juan City, Metro Manila, complete with service tags and a direct link to the live production platform.
- **Proponents & FAQ:** Academic developer profiles and platform inquiries (`askpawsitivecare@gmail.com`).
- **Mobile Navigation:** Floating liquid glassmorphism `<Dock />` menu for mobile viewports.

---

## Tech Stack

- **Framework:** React 18
- **Build Tool:** Vite 7
- **Styling:** Tailwind CSS v4 + Custom Animations
- **Animations:** Motion (Framer Motion API)
- **Icons:** Lucide React (`lucide-react`)

---

## Project Structure

```text
pawsitivecare/
│
├── public/
│   └── assets/
│       └── images/         # Optimized WebP assets (dogs.webp, img1.webp, tfc-land.webp, avatars)
│
├── src/
│   ├── components/         # Presentation components
│   │   ├── Navbar.jsx                  # Header navigation bar (desktop)
│   │   ├── MobileDockNavbar.jsx        # Bottom mobile dock container
│   │   ├── Dock.jsx                    # React Bits spring dock component
│   │   ├── Dock.css                    # Liquid glassmorphism dock styles
│   │   ├── HeroSection.jsx             # Hero section with animated dogs.webp
│   │   ├── AboutSection.jsx            # Foundation overview, ScrollExpand biometrics & workflow
│   │   ├── ScrollExpand.jsx            # React Bits ScrollExpand showcase
│   │   ├── ScrollExpand.css            # ScrollExpand animation styles
│   │   ├── ServicesGrid.jsx            # System Core platform capabilities grid
│   │   ├── ClientDeploymentSection.jsx # Target Pilot Partner showcase card & live platform link
│   │   ├── ContactSection.jsx          # Proponents team cards, FAQ accordion & inquiry form
│   │   ├── Footer.jsx                  # Left-aligned footer with role portals
│   │   └── FadeIn.jsx                  # Intersection observer animation wrapper
│   │
│   ├── data/
│   │   └── site.js         # Centralized site content, team data, and FAQs
│   │
│   ├── App.jsx             # Root layout container
│   ├── main.jsx            # React entry point
│   └── styles.css          # Tailwind CSS imports and utility styles
│
├── index.html              # Entry HTML document
├── package.json            # Project dependencies and scripts
├── vite.config.js          # Vite build configuration
└── README.md               # Repository documentation
```

---

## Local Setup Guide

### Prerequisites
Ensure you have **Node.js** (`>= 18.x`) and **npm** installed on your system.

### Quickstart

1. Clone the repository:
   ```bash
   git clone https://github.com/your-org/pawsitivecare.git
   cd pawsitivecare
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your web browser.

4. Build for production:
   ```bash
   npm run build
   ```
   Production build files are generated in the `dist/` folder.

---

## Project Terminology & Governance Rules

1. **System Definition:** PawsitiveCare is a *web-based pet management system*. Machine learning is used specifically within the *Species-Adaptive Pet Identification* module. The overall system should not be described as an "AI-powered pet management system."
2. **Module Name:** The identification module must strictly be referred to as **Species-Adaptive Pet Identification**.
3. **Verification Scope:** Identification outputs must be described as *supporting or verifying pet identity*, not guaranteeing identity.
4. **Style Guidelines:** No emojis in code or text content. All typography and badge pills follow standard white-background orange-outlined styling.

---

## Academic Development Team (Proponents)

**BS Information Technology — Polytechnic University of the Philippines, San Juan Campus**

- **Renielyn B. Lenon** — *Full-Stack Developer & ML Engineer*
- **Krissha Rhane R. Monte** — *Frontend Developer*
- **Lyeanne D. Gadiano** — *Frontend Developer*
- **Daniecy G. Calica** — *Database Administrator & Technical Documentation*

---

## Target Pilot Partner Establishment

- **Target Pilot Partner:** The Fur Club Pet Station
- **Location:** San Juan City, Metro Manila
- **Live Platform URL:** [https://thefurclub-pawsitivecare.vercel.app/](https://thefurclub-pawsitivecare.vercel.app/)
