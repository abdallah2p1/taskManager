# Project Management System - Frontend

A modern React-based frontend application for managing projects and tasks. This is a standalone frontend application with a clean and intuitive interface.

## 🚀 Features

### Project Management
- **Project List**: View all projects with title, description, dates, and status
- **Create Project**: Add new projects with validation
- **Edit Project**: Update existing project details
- **Delete Project**: Remove projects with confirmation dialog
- **Project Details**: View detailed project information with associated tasks

### Task Management
- **Task List**: Display tasks with title, description, assignee, status, and priority
- **Create Task**: Add new tasks to projects
- **Edit Task**: Update task details
- **Delete Task**: Remove tasks with confirmation
- **Status Tracking**: Visual badges for task status (To-Do, In-Progress, Done)
- **Priority Levels**: Low, Medium, High priority indicators

### Dashboard
- **Statistics**: Total projects and tasks count
- **Task Summary**: Breakdown of tasks by status
- **Quick Actions**: Fast access to common operations

### UI/UX Features
- Clean and modern design using Tailwind CSS and shadcn/ui
- Responsive layout for mobile and desktop
- Loading states with spinners
- Error handling with toast notifications
- Form validation
- Confirmation dialogs for destructive actions

## 🛠️ Tech Stack

- **React 19**: Modern React with functional components and Hooks
- **Wouter**: Lightweight routing library
- **Axios**: HTTP client for API calls
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: High-quality UI components
- **Vite**: Fast build tool and dev server
- **TypeScript**: Type-safe development

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or pnpm package manager

## 🔧 Installation

1. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

3. **Open your browser**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
client/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── ui/         # shadcn/ui components
│   │   └── Navbar.tsx  # Navigation bar
│   ├── pages/          # Page components
│   │   ├── Home.tsx              # Dashboard page
│   │   ├── ProjectsPage.tsx      # Project list page
│   │   ├── ProjectForm.tsx       # Create/Edit project
│   │   ├── ProjectDetailsPage.tsx # Project details with tasks
│   │   └── TaskForm.tsx          # Create/Edit task
│   ├── services/       # API service layer
│   ├── contexts/       # React contexts
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Utility functions
│   ├── App.tsx         # Main app with routing
│   └── main.tsx        # Application entry point
```

## 🎯 Usage Guide

### Creating a Project
1. Click "Create New Project" button on the dashboard or projects page
2. Fill in the required fields:
   - Title (required)
   - Description (required)
   - Start Date (required)
   - End Date (required)
   - Status (Planned, Active, or Completed)
3. Click "Create Project"

### Managing Tasks
1. Navigate to a project's detail page
2. Click "Add Task" to create a new task
3. Fill in task details:
   - Title (required)
   - Description (required)
   - Assignee (required)
   - Status (To-Do, In-Progress, Done)
   - Priority (Low, Medium, High)
   - Deadline (optional)
4. Click "Create Task"

### Editing and Deleting
- Use the "Edit" button to modify projects or tasks
- Use the "Delete" button to remove items (confirmation required)

## 🚦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run check` - Run TypeScript type checking
- `npm run format` - Format code with Prettier

## 🎨 Customization

### Styling
The application uses Tailwind CSS for styling. You can customize:
- Colors and theme in `client/src/index.css`
- Component styles in individual component files

### Components
All UI components are located in `client/src/components/ui/` and can be customized as needed.

## 🔌 Backend Integration

This is a frontend-only application. To connect it to a backend API:

1. Update the API base URL in your service files
2. Configure CORS on your backend to allow requests from `http://localhost:3000`
3. Implement the required API endpoints for projects and tasks

### Expected API Endpoints

**Project Endpoints:**
- `GET /api/projects` - Get all projects
- `GET /api/projects/{id}` - Get single project
- `POST /api/projects` - Create new project
- `PUT /api/projects/{id}` - Update project
- `DELETE /api/projects/{id}` - Delete project
- `GET /api/projects/{id}/tasks` - Get all tasks for a project

**Task Endpoints:**
- `POST /api/projects/{projectId}/tasks` - Create new task
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task

## 📝 Important Notes

1. **Standalone Frontend**: This is a frontend-only application. You'll need to connect it to a backend API for full functionality.

2. **Mock Data**: Consider implementing mock data or a mock API service for development and testing.

3. **Form Validation**: All forms include client-side validation to ensure data quality.

4. **Responsive Design**: The application works on mobile, tablet, and desktop devices.

## 🐛 Troubleshooting

**Issue**: Module not found errors
- **Solution**: Run `npm install` or `pnpm install` to install dependencies

**Issue**: Port already in use
- **Solution**: Change the port in `vite.config.ts` or stop the process using port 3000

**Issue**: Build errors
- **Solution**: Run `npm run check` to identify TypeScript errors

## 📄 License

This project is provided as-is for educational and demonstration purposes.

## 🤝 Contributing

This is a demonstration project. Feel free to modify and extend it for your needs.

---

**Built with ❤️ using React, Tailwind CSS, and shadcn/ui**
