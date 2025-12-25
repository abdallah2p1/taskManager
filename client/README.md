# Project Management Frontend

A modern project management application built with React, TypeScript, and Vite.

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Radix UI** - Headless UI components
- **Wouter** - Lightweight routing
- **TanStack Query** - Data fetching and state management
- **Lucide React** - Icons

## 📁 Project Structure

```
client/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/         # Page components
│   ├── contexts/      # React contexts (Auth, Theme)
│   ├── hooks/         # Custom React hooks
│   ├── lib/           # Utility functions
│   ├── services/      # API services
│   ├── App.tsx        # Main app component
│   ├── main.tsx       # Entry point
│   └── index.css      # Global styles
├── public/            # Static assets
└── index.html         # HTML template
```

## 🔧 Configuration Files

- `vite.config.ts` - Vite configuration
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.js` - Tailwind CSS configuration
- `postcss.config.js` - PostCSS configuration

## 🎨 Features

- **Authentication** - Login/Signup with mock backend
- **Project Management** - Create, edit, and delete projects
- **Task Management** - Manage tasks within projects
- **Responsive Design** - Mobile-friendly interface
- **Dark Mode Ready** - Theme support built-in

## 📝 Notes

This is a frontend-only application with mock data. Authentication and data are simulated using localStorage.

## 🐛 Troubleshooting

If you encounter issues:

1. Delete `node_modules` and `package-lock.json`
2. Run `npm install` again
3. Clear browser cache
4. Restart the dev server

## 📄 License

Private project
