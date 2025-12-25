import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import LoginPage from "@/pages/Login";
import NotFound from "@/pages/NotFound";
import SignupPage from "@/pages/Signup";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./contexts/AuthContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import ProjectDetailsPage from "./pages/ProjectDetailsPage";
import ProjectForm from "./pages/ProjectForm";
import ProjectsPage from "./pages/ProjectsPage";
import TaskForm from "./pages/TaskForm";
import TeamsPage from "./pages/TeamsPage";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <>
            <Layout>
        <Switch>
        <Route path={"/"} component={Home} />
          <Route path="/login" component={LoginPage} />
          <Route path="/signup" component={SignupPage} />
        <ProtectedRoute path="/projects" component={ProjectsPage} />
        <ProtectedRoute path="/projects/new" component={ProjectForm} />
        <ProtectedRoute path="/projects/:id/edit" component={ProjectForm} />
        <ProtectedRoute path="/projects/:id" component={ProjectDetailsPage} />
        <ProtectedRoute path="/projects/:id/tasks/new" component={TaskForm} />
        <ProtectedRoute path="/tasks/:id/edit" component={TaskForm} />
        <Route path={"/404"} component={NotFound} />
        {/* Final fallback route */}
        <ProtectedRoute path="/teams" component={TeamsPage} />
          <Route component={NotFound} />
      </Switch>
        </Layout>
    </>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        switchable
      >
        <TooltipProvider>
          <Toaster />
          <AuthProvider>
            <Router />
          </AuthProvider>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
