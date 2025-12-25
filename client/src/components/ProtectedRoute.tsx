import { useAuth } from "@/contexts/AuthContext";
import { ComponentType } from "react";
import { Route, useLocation } from "wouter";

interface Props {
  path: string;
  component: ComponentType<any>;
}

// Simple wrapper around wouter <Route> that checks authentication.
export default function ProtectedRoute({ path, component: Component }: Props) {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();

  if (!isAuthenticated) {
    navigate("/login")
    return null;
  }

  return <Route path={path} component={Component} />;
}
