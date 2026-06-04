import { create } from 'zustand';

// Define the structure of your authentication state
interface AuthState {
  isAuthenticated: boolean;
    isAuthLoading: boolean,
  user: any | null;
  checkAuth: () => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  isAuthLoading:true,
  user: null,

  // Centralised function to check auth status via backend cookie
  checkAuth: async () => {
    try {
      const response = await fetch('http://localhost:8001/auth/middleware', {
        method: "POST",
        credentials: 'include'
      });
      const data = await response.json();
      console.log("Data from auth check:", data);

      if (data.success) {
        set({ isAuthenticated: true,isAuthLoading:false, user: data.user || null });
      } else {
        set({ isAuthenticated: false, user: null,isAuthLoading:false });
      }
    } catch (err) {
      console.error("Auth check failed:", err);
      set({ isAuthenticated: false, user: null,isAuthLoading:false });
    }
  },

  // Clear state on logout
  logout: () => set({ isAuthenticated: false, user: null })
}));
