import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  username: string;
  fullName: string;
  avatar: string;
}

interface AuthState {
  user: User | null;
  login: (username: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (username: string) => set({ 
        user: { 
          id: '1', 
          username: username || 'guest.user', 
          fullName: 'Guest User', 
          avatar: 'https://i.pravatar.cc/150?img=33' 
        } 
      }),
      logout: () => set({ user: null }),
    }),
    {
      name: 'auth-storage', // Key used in localStorage
    }
  )
);
