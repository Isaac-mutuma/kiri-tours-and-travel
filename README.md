<<<<<<< HEAD
# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

=======

# Kiri Tours & Travel
## Project info
A modern, minimalist website for **Kiri Tours & Travel** — a Kenya-based tour and travel company offering unforgettable experiences across East Africa including safaris, beach vacations, island tours, and cultural adventures.
**URL**: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID
![Kiri Tours & Travel](src/assets/hero-safari.jpg)


Kiri Tours & Travel creates memorable travel experiences across East Africa. This website serves as the company's digital storefront, showcasing destinations, tour packages, traveler testimonials, and a photo gallery — all wrapped in a clean, nature-inspired design.
Simply visit the [Lovable Project](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and start prompting.
### Key Features
Changes made via Lovable will be committed automatically to this repo.
- **Hero Section** — Full-width safari landscape with animated headline, call-to-action buttons, and decorative travel-path elements
- **About Section** — Company introduction with minimalist iconography
- **Popular Destinations** — Interactive grid cards for Diani Beach, Maasai Mara, Wasini Island, Zanzibar, and Mount Kenya
- **Tour Packages** — Categorized cards for Safari, Beach, Cultural, and Adventure tours with pricing placeholders
- **Why Choose Us** — Icon-driven value propositions (Local Guides, Affordable Packages, Custom Plans, 24/7 Support)
- **Testimonials** — Animated review slider with traveler quotes
- **Photo Gallery** — Grid-style travel photography showcasing safaris, beaches, mountains, and culture
- **Call to Action** — Booking encouragement section with accent styling
- **Newsletter Signup** — Email subscription form in the footer
- **WhatsApp Button** — Floating contact button for instant messaging
- **Mobile-First Design** — Fully responsive layout with hamburger navigation
**Use your preferred IDE**
---
If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.
## 🎨 Brand & Design System
The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)
### Color Palette
Follow these steps:
| Token        | Value                | Usage                              |
| ------------ | -------------------- | ---------------------------------- |
| `--primary`  | Olive/Dark Green     | Headers, buttons, navigation       |
| `--accent`   | Warm Orange          | CTAs, highlights, adventure accent |
| `--golden`   | Golden Yellow        | Sun/travel decorative elements     |
| `--sand`     | Warm Sand            | Subtle background accents          |
| `--background` | Light Warm White   | Page background                    |
```sh
# Step 1: Clone the repository using the project's Git URL.
### Typography
| Role     | Font        | Weights          |
| -------- | ----------- | ---------------- |
| Headings | Montserrat  | 400–800          |
| Body     | Inter       | 300–600          |
### Design Principles
- Clean, minimalist layout with generous white space
- Rounded cards with soft shadows (`--shadow-card`, `--shadow-elevated`)
- Smooth scroll behavior and scroll-triggered animations via Framer Motion
- Nature-inspired, elegant, and adventurous aesthetic
---
## 🛠 Tech Stack
| Technology            | Purpose                          |
| --------------------- | -------------------------------- |
| **React 18**          | UI framework                     |
| **TypeScript**        | Type safety                      |
| **Vite**              | Build tool & dev server          |
| **Tailwind CSS**      | Utility-first styling            |
| **shadcn/ui**         | Accessible UI component library  |
| **Framer Motion**     | Scroll & layout animations       |
| **React Router DOM**  | Client-side routing              |
| **Lucide React**      | Icon library                     |
| **Vitest**            | Unit testing                     |
| **Playwright**        | End-to-end testing               |
---
## 📁 Project Structure
```
├── public/                  # Static assets (favicon, robots.txt)
├── src/
│   ├── assets/              # Images (hero, destinations, gallery)
│   ├── components/
│   │   ├── ui/              # shadcn/ui primitives (Button, Card, etc.)
│   │   ├── Navbar.tsx        # Fixed navigation with mobile menu
│   │   ├── HeroSection.tsx   # Full-width hero with animations
│   │   ├── AboutSection.tsx  # Company introduction
│   │   ├── DestinationsSection.tsx  # Destination cards grid
│   │   ├── PackagesSection.tsx      # Tour package cards
│   │   ├── WhyChooseUsSection.tsx   # Value propositions
│   │   ├── TestimonialsSection.tsx  # Animated review slider
│   │   ├── GallerySection.tsx       # Photo gallery grid
│   │   ├── CTASection.tsx           # Booking call-to-action
│   │   ├── Footer.tsx               # Footer with links & newsletter
│   │   └── WhatsAppButton.tsx       # Floating WhatsApp contact
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utility functions
│   ├── pages/
│   │   ├── Index.tsx        # Main landing page
│   │   └── NotFound.tsx     # 404 page
│   ├── App.tsx              # Root app component with routing
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles & design tokens
├── index.html               # HTML template with SEO meta tags
├── tailwind.config.ts       # Tailwind theme configuration
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies & scripts
```
---
## 🚀 Getting Started
### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- npm or [bun](https://bun.sh/)
### Installation
```bash
# Clone the repository
git clone <YOUR_GIT_URL>
# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>
# Step 3: Install the necessary dependencies.
npm i
# Install dependencies
npm install
# Step 4: Start the development server with auto-reloading and an instant preview.
# Start the development server
npm run dev
```
**Edit a file directly in GitHub**
The app will be available at `http://localhost:8080`.
- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.
### Available Scripts
**Use GitHub Codespaces**
| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start development server with HMR        |
| `npm run build`   | Production build                         |
| `npm run build:dev` | Development build                      |
| `npm run preview` | Preview production build locally         |
| `npm run lint`    | Run ESLint                               |
| `npm run test`    | Run unit tests (Vitest)                  |
| `npm run test:watch` | Run tests in watch mode               |
>>>>>>> 8a3b321273d753d1448d9afc1081bdc1aa17f56b
- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.
<<<<<<< HEAD

## What technologies are used for this project?

This project is built with:

=======
---
## What technologies are used for this project?
## 🌐 Deployment
This project is built with:
This project is built with [Lovable](https://lovable.dev). To deploy:
>>>>>>> 8a3b321273d753d1448d9afc1081bdc1aa17f56b
- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS
<<<<<<< HEAD

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

=======
1. Open your [Lovable project](https://lovable.dev)
2. Navigate to **Share → Publish**
3. Optionally connect a custom domain via **Project → Settings → Domains**
## How can I deploy this project?
For custom domain setup, see: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.
---
## Can I connect a custom domain to my Lovable project?
## 📄 License
Yes, you can!
© 2025 Kiri Tours & Travel. All rights reserved.
To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.
>>>>>>> 8a3b321273d753d1448d9afc1081bdc1aa17f56b
Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
