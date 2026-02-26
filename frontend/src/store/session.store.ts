import { create } from 'zustand';

type SessionState = {
  token: string | null;
  setToken: (token: string | null) => void;
  logout: () => void;
};

export const useSessionStore = create<SessionState>((set) => ({
  token: localStorage.getItem('token'),
  setToken: (token) => {
    if (token) localStorage.setItem('token', token);
    else localStorage.removeItem('token');
    set({ token });
  },
  logout: () => {
    localStorage.removeItem('token');
    set({ token: null });
  },
}));