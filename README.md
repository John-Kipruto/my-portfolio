<div align="center">
  <!-- Add the supplied thumbnail to assets/readme/john_kipruto_tech_portfolio.png before publishing. -->
  <img src="assets/readme/john_kipruto_tech_portfolio.png" alt="John Kipruto project concept banner" width="100%" />
  <br /><br />
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" />
  <img alt="React" src="https://img.shields.io/badge/React-087EA4?style=for-the-badge&logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img alt="Vercel" src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" />
  <h1>John Kipruto | Software Engineering Portfolio</h1>
  <p>A Next.js portfolio presenting backend, web and mobile engineering through four technical case studies and interactive browser simulations.</p>
  <p><a href="https://github.com/John-Kipruto">John Kipruto</a> · Software Engineering Portfolio</p>
</div>

## 📋 Table of Contents

1. [Introduction](#introduction)
2. [Tech Stack](#tech-stack)
3. [Features](#features)
4. [Architecture](#architecture)
5. [Quick Start](#quick-start)
6. [Demo Walkthrough](#demo-walkthrough)
7. [Testing](#testing)
8. [Deployment](#deployment)
9. [Project Status](#project-status)
10. [Assets](#assets)
11. [Author](#author)

## ✨ <a id="introduction"></a>Introduction

A Next.js portfolio presenting backend, web and mobile engineering through four technical case studies and interactive browser simulations.

This project explores practical software engineering decisions using a TypeScript-first stack. It is part of a four-project engineering portfolio covering financial systems, SaaS, applied AI and real-time logistics.

## ⚙️ <a id="tech-stack"></a>Tech Stack

- **Next.js** — React framework for the web interface and routing.
- **React** — Component-based interactive UI.
- **TypeScript** — Shared typed language across the application.
- **Vercel** — Hosting for the portfolio.

## 🔋 <a id="features"></a>Features

- **Project case studies:** Explore LedgerBank, TenantFlow, DocIntel and FleetTrack.
- **Interactive demos:** Try simulated transfers, approvals, document retrieval and delivery tracking.
- **Architecture documentation:** Explain engineering decisions and trade-offs.
- **Deployment links:** Configure independent application and source repository URLs.
- **Responsive design:** Present work in a consistent professional layout.

## 🏗️ <a id="architecture"></a>Architecture

```text
Next.js App Router --> Server-rendered case studies + client-side demo state; optional links to independent applications.
```

```text
app/          # Routes and layouts
components/   # UI and interactive demos
lib/          # Project metadata and simulation logic
tests/        # Sandbox tests
```

## 🤸 <a id="quick-start"></a>Quick Start

**Prerequisites:** [Node.js](https://nodejs.org/) 22+, npm and [Git](https://git-scm.com/).

Open this project directory after extracting the suite or cloning your repository.

```bash
cp .env.example .env.local
```

On PowerShell, use `Copy-Item .env.example .env.local`.

**Environment configuration**

```env
# Public configuration only. Never put credentials here.
NEXT_PUBLIC_NAME=John Kipruto
NEXT_PUBLIC_GITHUB=https://github.com/John-Kipruto
NEXT_PUBLIC_EMAIL=
NEXT_PUBLIC_LINKEDIN=
NEXT_PUBLIC_LEDGERBANK_LIVE=http://localhost:3200
NEXT_PUBLIC_LEDGERBANK_REPO=
NEXT_PUBLIC_TENANTFLOW_LIVE=http://localhost:3300
NEXT_PUBLIC_TENANTFLOW_REPO=
NEXT_PUBLIC_DOCINTEL_LIVE=http://localhost:3400
NEXT_PUBLIC_DOCINTEL_REPO=

NEXT_PUBLIC_FLEETTRACK_LIVE=http://localhost:3500
NEXT_PUBLIC_FLEETTRACK_REPO=
```

Public configuration only: replace localhost links with deployed HTTPS URLs or leave them blank. Never store credentials in `NEXT_PUBLIC_*` variables.

```bash
npm install
npm run dev
```

Open [http://localhost:3100](http://localhost:3100).

## 🎯 <a id="demo-walkthrough"></a>Demo Walkthrough

Open the homepage, select a project case study and try its interactive simulation. The portfolio does not require databases, API credentials or running project backends.

## 🧪 <a id="testing"></a>Testing

```bash
npm install
npm test
npm run typecheck
npm run build
```

## 🚀 <a id="deployment"></a>Deployment

Import the portfolio into Vercel as a Next.js project, set the public environment variables above, and redeploy whenever build-time values change. The site can run independently of all four project APIs.

## 🚧 <a id="project-status"></a>Project Status

Browser simulations use synthetic data and are not connected to the live APIs. The portfolio is deployed on Vercel; the exact public URL is not specified here.

Full dependency-backed builds and end-to-end deployment were not verified during initial assembly. Run the tests and validate the deployed flows before treating this as a public demo.

## 🖼️ <a id="assets"></a>Assets

The hero image is a conceptual product illustration, not a captured application screenshot. Place the previously generated `john_kipruto_tech_portfolio.png` in `assets/readme/` in the repository. Replace it with real screenshots when available.

## 👨‍💻 <a id="author"></a>Author

**John Kipruto** — Software Engineer · [GitHub](https://github.com/John-Kipruto)

README layout inspired by [Recurrly](https://github.com/adrianhajdin/react-native-recurrly).
