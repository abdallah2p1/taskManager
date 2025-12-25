# 🔧 Troubleshooting Guide - Project Management Frontend

## ✅ What Has Been Fixed

I've created all the missing configuration files needed for your project:

### Created Files:

1. **package.json** - Project dependencies and scripts
2. **vite.config.ts** - Vite bundler configuration
3. **tsconfig.json** - TypeScript configuration
4. **tsconfig.node.json** - Node-specific TypeScript config
5. **tailwind.config.js** - Tailwind CSS styling configuration
6. **postcss.config.js** - PostCSS configuration
7. **.gitignore** - Git ignore rules
8. **README.md** - Project documentation
9. **setup.bat** - Automated setup script for Windows

### Added Dependency:

- **axios** (^1.7.9) - Required by `src/lib/api.ts`

---

## 🚀 How to Get Your Project Running

### Option 1: Using the Setup Script (Recommended)

1. Double-click `setup.bat` in the `client` folder
2. Wait for dependencies to install
3. Run `npm run dev`
4. Open http://localhost:5173 in your browser

### Option 2: Manual Installation

Open Command Prompt in the `client` directory and run:

```cmd
npm install
npm run dev
```

---

## 🐛 Common Issues & Solutions

### Issue 1: "npm: command not found"

**Problem:** Node.js is not installed or not in PATH

**Solution:**

1. Download Node.js from https://nodejs.org/ (LTS version recommended)
2. Install it (make sure to check "Add to PATH" during installation)
3. Restart your terminal/computer
4. Verify: `node --version` and `npm --version`

### Issue 2: npm install hangs or fails

**Possible Solutions:**

**Solution A: Clear npm cache**

```cmd
npm cache clean --force
npm install
```

**Solution B: Delete and reinstall**

```cmd
rmdir /s /q node_modules
del package-lock.json
npm install
```

**Solution C: Use different npm registry**

```cmd
npm install --registry=https://registry.npmmirror.com
```

**Solution D: Try yarn instead**

```cmd
npm install -g yarn
yarn install
yarn dev
```

### Issue 3: Port 5173 already in use

**Solution:** Kill the process using the port or change the port in `vite.config.ts`:

```typescript
server: {
  port: 3000,  // Change to any available port
  strictPort: false,
},
```

### Issue 4: Module not found errors

**Problem:** Missing dependencies

**Solution:**

```cmd
npm install
```

If specific module is missing, install it:

```cmd
npm install <module-name>
```

### Issue 5: TypeScript errors

**Solution:**

1. Restart your IDE/VSCode
2. Delete `.tsbuildinfo` if it exists
3. Run: `npm run build` to see detailed errors

---

## 📋 What Should Work Now

Once you successfully run `npm install` and `npm run dev`, you should have:

✅ **Authentication Pages**

- Login page at `/login`
- Signup page at `/signup`
- Mock authentication (any email/password works in development)

✅ **Project Management**

- View all projects at `/projects`
- Create new projects at `/projects/new`
- Edit projects at `/projects/:id/edit`
- View project details at `/projects/:id`

✅ **Task Management**

- View tasks within projects
- Create tasks at `/projects/:id/tasks/new`
- Edit tasks at `/tasks/:id/edit`
- Drag-and-drop task boards (if implemented)

✅ **Teams Page**

- Team management at `/teams`

✅ **Home Page**

- Dashboard at `/`

---

## 🔍 How to Verify Everything Works

### 1. Start the Dev Server

```cmd
npm run dev
```

You should see output like:

```
VITE v6.0.1  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### 2. Open in Browser

Navigate to http://localhost:5173

### 3. Test Authentication

1. Go to `/login`
2. Enter any email and password
3. Click "Login"
4. You should be redirected to the home page

### 4. Test Projects

1. Go to `/projects`
2. You should see sample projects (from mockApi.ts)
3. Try creating a new project
4. Try editing an existing project

### 5. Test Tasks

1. Click on a project to view details
2. You should see associated tasks
3. Try creating a new task
4. Try editing task status

---

## 🎯 Mock Data Information

Your project uses **mock data** since there's no backend server. The mock data is defined in:

- `src/services/mockApi.ts` - Mock API responses
- `src/contexts/AuthContext.tsx` - Mock authentication

**Sample Mock Projects:**

1. Website Redesign
2. Mobile App Development
3. Database Migration

**Sample Mock Tasks:**

- Various tasks assigned to different team members
- Different statuses: To-Do, In-Progress, Done
- Different priorities: High, Medium, Low

---

## 📁 Project Structure Reference

```
client/
├── src/
│   ├── components/        # UI components
│   │   ├── ui/           # shadcn/ui components
│   │   ├── Sidebar.tsx   # Navigation sidebar
│   │   ├── Layout.tsx    # Page layout wrapper
│   │   └── ...
│   ├── pages/            # Page components
│   │   ├── Home.tsx
│   │   ├── Login.tsx
│   │   ├── ProjectsPage.tsx
│   │   └── ...
│   ├── contexts/         # React contexts
│   │   ├── AuthContext.tsx
│   │   └── ThemeContext.tsx
│   ├── services/         # API services
│   │   ├── mockApi.ts
│   │   ├── projectService.ts
│   │   └── taskService.ts
│   ├── lib/              # Utilities
│   │   ├── api.ts
│   │   ├── utils.ts
│   │   └── trpc.ts
│   ├── hooks/            # Custom hooks
│   ├── App.tsx           # Main app component
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── index.html            # HTML template
├── package.json          # ✅ CREATED
├── vite.config.ts        # ✅ CREATED
├── tsconfig.json         # ✅ CREATED
├── tailwind.config.js    # ✅ CREATED
├── postcss.config.js     # ✅ CREATED
├── setup.bat             # ✅ CREATED
└── README.md             # ✅ CREATED
```

---

## 🆘 Still Having Issues?

If things still don't work after following this guide:

1. **Check Node.js version:**

   ```cmd
   node --version
   ```

   Should be v18 or higher

2. **Check if you're in the right directory:**

   ```cmd
   cd
   ```

   Should show: `...\project-management-frontend\client`

3. **List files to verify config files exist:**

   ```cmd
   dir
   ```

   You should see: package.json, vite.config.ts, tsconfig.json, etc.

4. **Check for error messages:**
   - Look at terminal output carefully
   - Check browser console (F12)
   - Look for red error messages

5. **Common fixes:**
   - Restart your computer
   - Use PowerShell instead of CMD
   - Try running terminal as Administrator
   - Check antivirus isn't blocking npm

---

## 📝 Quick Command Reference

```cmd
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint

# Clear npm cache
npm cache clean --force

# Update dependencies
npm update

# Check outdated packages
npm outdated
```

---

## ✨ Next Steps After Setup

Once everything is running:

1. **Explore the UI** - Browse all pages to see what's available
2. **Check Mock Data** - Look at `src/services/mockApi.ts` to understand the data
3. **Customize** - Modify colors, styles, components as needed
4. **Add Features** - Build new features on top of this foundation
5. **Connect Real Backend** - When ready, replace mock API with real API calls

---

Good luck! 🚀
