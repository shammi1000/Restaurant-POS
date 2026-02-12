# PixelPlate POS 🍽️

A modern, elegant Point of Sale (POS) system designed specifically for restaurants. PixelPlate POS combines mobile ordering, inventory management, table reservations, and QR-based ordering into one seamless platform.

![Restaurant POS System](https://img.shields.io/badge/Restaurant-POS%20System-gold?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-3178C6?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5.4.19-646CFF?style=for-the-badge&logo=vite)

## ✨ Features

### 📱 Mobile POS
Take orders tableside with an intuitive mobile interface that works on any device. Streamline your service and reduce wait times.

### 📊 Smart Inventory Management
Real-time inventory tracking with automated alerts and AI-powered stock predictions. Never run out of key ingredients again.

### 📅 Reservation System
Seamless booking system with table management and automated waitlist functionality.

### 🔲 QR Ordering
Enable contactless ordering with beautiful digital menus featuring photos, allergen information, and smart upsell suggestions.

### 📈 Analytics & Reporting
Track revenue, monitor performance, and gain insights into your restaurant operations.

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v18 or higher) - [Install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)
- **npm** or **bun** package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <YOUR_GIT_URL>
   cd pixel-plate-pos-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   bun dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to see the application running.

## 🛠️ Tech Stack

This project is built with modern web technologies:

- **[Vite](https://vitejs.dev/)** - Lightning-fast build tool and dev server
- **[React 18](https://react.dev/)** - UI library with latest features
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[shadcn/ui](https://ui.shadcn.com/)** - Beautiful, accessible component library
- **[Framer Motion](https://www.framer.com/motion/)** - Smooth animations
- **[React Router](https://reactrouter.com/)** - Client-side routing
- **[React Hook Form](https://react-hook-form.com/)** - Form validation
- **[Zod](https://zod.dev/)** - Schema validation
- **[Recharts](https://recharts.org/)** - Data visualization

## 📁 Project Structure

```
pixel-plate-pos-main/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Page components (Index, Features, Pricing, etc.)
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Utility functions
│   ├── assets/         # Images and static assets
│   ├── App.tsx         # Main application component
│   └── main.tsx        # Application entry point
├── public/             # Static files
└── package.json        # Project dependencies
```

## 🧪 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run test` - Run tests
- `npm run test:watch` - Run tests in watch mode

## 🎨 Development

### Code Style

This project uses ESLint for code quality and consistency. Run `npm run lint` to check for issues.

### Testing

Tests are written using Vitest and React Testing Library:

```bash
npm run test        # Run tests once
npm run test:watch  # Run tests in watch mode
```

## 📦 Building for Production

Create an optimized production build:

```bash
npm run build
```

The build output will be in the `dist/` directory, ready to be deployed to any static hosting service.

## 🚀 Deployment

This application can be deployed to various platforms:

### Vercel (Recommended)
1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Deploy with one click

### Netlify
1. Push your code to GitHub
2. Import the project in [Netlify](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `dist`

### Other Platforms
Any static hosting service that supports single-page applications will work (GitHub Pages, Cloudflare Pages, AWS S3, etc.)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 💬 Support

For questions, issues, or feature requests, please open an issue on GitHub.

---

**Built with ❤️ for the restaurant industry**
