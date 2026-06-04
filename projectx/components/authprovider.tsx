'use client'
import { useEffect } from "react";
import { useAuthStore } from "@/store/authstore";

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const checkAuth = useAuthStore((state) => state.checkAuth);
  useEffect(() => {
    checkAuth(); // This will now run exactly once when the entire website loads
  }, [checkAuth]);

  return <>{children}</>;
}
