import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type UserData = {
  id: string;
  email: string;
  username: string;
  created_at: string;
};

interface UserAuth {
  isloading: boolean;
  error: string | null;
  success: boolean;
  user: UserData | null;
  login: (formData: { email: string; password: string }) => Promise<void>;
  register: (formData: { username: string; email: string; password: string }) => Promise<void>;
  logout: () => Promise<void>,
  resetStatus:()=>void
}

export const userAuthStore = create<UserAuth>()(
  persist(
    (set) => ({
      isloading: false,
      error: null,
      user: null,
      success: false,
      resetStatus: () => set({ error: null, success: false, isloading: false }),

      login: async (formData) => {
        set({ isloading: true, error: null });
        try {
          const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify(formData),
          });
          const data = await response.json();

          if (!response.ok) {
            throw new Error(data.message || 'Invalid email or password');
          }

          if (data.token) {
            set({ user: data?.user, success: true });
          }
        } catch (err) {
          set({ error: err instanceof Error ? err.message : 'An unexpected error occurred' });
        } finally {
          set({ isloading: false });
        }
      },

      register: async (formData) => {
        set({ isloading: true, error: null });
        try {
          const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify(formData),
          });
          const data = await response.json();

          if (!response.ok) {
            throw new Error(data.message || 'Registration failed');
          }

          set({ success: true });
        } catch (err) {
          set({ error: err instanceof Error ? err.message : 'An unexpected error occurred' });
        } finally {
          set({ isloading: false });
        }
      },

      logout: async () => {
        set({ isloading: true, error: null });
        // try {
        //   // Optional: Call your backend to clear HTTP-only auth cookies
        //   await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/logout`, {
        //     method: 'POST',
        //     credentials: 'include',
        //   });
        // } catch (err) {
        //   console.error('Logout request failed:', err);
        // } 
          // Clear user state (zustand/persist will automatically update localStorage)
          set({ user: null, success: false, error: null, isloading: false });
        
      },
    }),
    {
      name: 'slacker-auth-storage',
      partialize: (state) => ({ user: state.user }),
    }
  )
);
