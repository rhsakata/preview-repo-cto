# AAC Communication App for Autistic Children

An accessible, affordable Augmentative and Alternative Communication (AAC) application designed to help children with autism spectrum disorder (ASD) communicate effectively using visual symbols, text, and voice output.

## 📋 Overview

This project aims to create a tablet-optimized web application that provides intuitive, customizable tools enabling children with autism to express their needs, feelings, wants, and ideas. The app is designed with accessibility, user-friendliness, and cultural sensitivity at its core.

### Key Features
- **Symbol-Based Communication**: Customizable symbol library with visual representations
- **Text-to-Speech Output**: Natural voice synthesis in multiple languages
- **Personalizable Communication Boards**: Create and customize layouts for quick symbol access
- **Multi-User Profiles**: Support for multiple children with individual settings
- **Progress Tracking**: Analytics and reports for parents and therapists
- **Offline Functionality**: Full functionality without internet connection
- **Accessibility-First Design**: WCAG 2.1 AA compliant with high contrast options

### Target Platform
- **Platform**: Web-based application (Next.js)
- **Target Device**: Tablet devices (iPad, Android tablets)
- **Primary Language**: English (US)
- **Planned Languages**: Brazilian Portuguese, Latin American Spanish

## 📖 Documentation

For detailed information about the project, see:

- **[Product Requirements Document (PRD)](./PRD.md)** - Complete PRD with 837 lines including:
  - Overview and Product Vision
  - User Personas
  - Functional and Non-Functional Requirements
  - Competitive Analysis
  - Implementation Resources
  - Development Timeline

- **[Implementation Summary](./IMPLEMENTATION.md)** - Technical implementation details and status

- **[Symbol Research](./SYMBOL_RESEARCH.md)** - Comprehensive research on 6 free symbol libraries:
  - Mulberry Symbols (3,000+ symbols, CC BY-SA 4.0)
  - ARASAAC (20,000+ symbols, CC BY-NC-ND)
  - Libre Symbols (500+ symbols, CC0)
  - OpenSymbols (50,000+ symbols, mixed licenses)
  - License analysis and recommendations
  - Integration guidance

- **[Integration Guide](./INTEGRATION_GUIDE.md)** - Step-by-step guide to integrate symbols:
  - Download instructions
  - Code examples
  - Complete symbol database (84 symbols)
  - Component updates

- **[Quick Start Guide](./QUICK_START_SYMBOLS.md)** - 20-minute quick start for adding symbols

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm, yarn, pnpm, or bun package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd aac-communication-app
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🏗️ Tech Stack

- **Framework**: Next.js 16 (React-based)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Database**: PostgreSQL (planned)
- **Hosting**: Vercel

## 🎯 Project Goals

1. **Accessibility**: Create an intuitive, WCAG-compliant interface for children with diverse communication needs
2. **Affordability**: Provide a freemium model removing financial barriers to AAC technology
3. **Cross-Platform**: Ensure availability across different devices and operating systems
4. **Customization**: Allow parents and therapists to tailor the app to each child's unique needs
5. **Evidence-Based**: Ground features in AAC research and best practices

## 🤝 Contributing

This project is focused on supporting autistic children and their families. Contributions that improve accessibility, user experience, and functionality are welcome.

## 📄 License

[License information to be determined]

## 🙏 Acknowledgments

Built with support from autism research, AAC specialists, and parent advisory boards to ensure the app meets the real needs of children with autism.

---

## Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org) - Learn about Next.js features
- [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS framework
- [TypeScript](https://www.typescriptlang.org/) - Typed JavaScript

## Deploy on Vercel

The easiest way to deploy this Next.js app is to use the [Vercel Platform](https://vercel.com/new).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploy) for more details.
