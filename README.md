# Ravani Purv — Flutter Developer Portfolio

A personal portfolio website built with **Next.js**, **Tailwind CSS**, and deployed on **Vercel**.

🌐 **Live Site:** [v0-portfolio-creation-c31fi0p27-purvravani0587s-projects.vercel.app](https://v0-portfolio-creation-c31fi0p27-purvravani0587s-projects.vercel.app)

---

## 📸 Screenshots

### Hero Section
![Hero](./public/screenshots/hero.png)

### Experience Section
![Experience](./public/screenshots/experience.png)

### Projects Section
![Projects](./public/screenshots/projects.png)

### Projects (continued)
![Projects 2](./public/screenshots/projects2.png)

### Education & Skills
![Education](./public/screenshots/education.png)

### Contact Section
![Contact](./public/screenshots/contact.png)

---

## 🚀 Getting Started

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

---

## 🛠 Tech Stack

- **Framework:** Next.js 14
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Deployment:** Vercel

---

## 📁 Project Structure

```
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── portfolio/
│       ├── hero.tsx
│       ├── header.tsx
│       ├── experience.tsx
│       ├── projects.tsx
│       ├── education.tsx
│       ├── contact.tsx
│       └── footer.tsx
└── public/
    └── resume.pdf
```

---

## 🚢 Deployment

### ▶ Option 1: Deploy on Vercel (Recommended)

The easiest way — one click deploy:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Purvravani0587/v0-portfolio-creation)

**Or manually via Vercel CLI:**

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy (from project root)
vercel

# Deploy to production
vercel --prod
```

---

### ▶ Option 2: Deploy on Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build the project
npm run build

# Deploy
netlify deploy --dir=.next --prod
```

> ⚠️ Add a `netlify.toml` in root:
> ```toml
> [build]
>   command = "npm run build"
>   publish = ".next"
>
> [[plugins]]
>   package = "@netlify/plugin-nextjs"
> ```

---

### ▶ Option 3: Self-Host (VPS / Server)

```bash
# 1. Clone the repo
git clone https://github.com/Purvravani0587/v0-portfolio-creation.git
cd v0-portfolio-creation

# 2. Install dependencies
npm install

# 3. Build for production
npm run build

# 4. Start production server
npm run start
```

App runs on `http://localhost:3000` by default.

**With PM2 (keep it running):**
```bash
npm install -g pm2
pm2 start npm --name "portfolio" -- start
pm2 save
pm2 startup
```

---

### ▶ Option 4: Docker

Create a `Dockerfile` in the root:

```dockerfile
FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm install

FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
# Build Docker image
docker build -t portfolio .

# Run container
docker run -p 3000:3000 portfolio
```

---

## Built with v0

This repository is linked to a [v0](https://v0.app) project.

[Continue working on v0 →](https://v0.app/chat/projects/prj_oWP20It38QoKtp6wqbvLNyKQSElj)

<a href="https://v0.app/chat/api/kiro/clone/Purvravani0587/v0-portfolio-creation" alt="Open in Kiro"><img src="https://pdgvvgmkdvyeydso.public.blob.vercel-storage.com/open%20in%20kiro.svg?sanitize=true" /></a>
