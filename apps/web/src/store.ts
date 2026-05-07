import { create } from 'zustand';
import { Message, Session } from 'shared';

interface AppState {
  theme: 'dark' | 'light';
  sessions: Session[];
  activeSessionId: string | null;
  messages: Message[];
  isStreaming: boolean;
  setTheme: (theme: 'dark' | 'light') => void;
  setSessions: (sessions: Session[]) => void;
  setActiveSessionId: (id: string | null) => void;
  setMessages: (messages: Message[]) => void;
  addMessage: (message: Message) => void;
  updateMessage: (id: string, content: string) => void;
  setStreaming: (isStreaming: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  theme: 'dark',
  sessions: [],
  activeSessionId: null,
  messages: [],
  isStreaming: false,
  setTheme: (theme) => set({ theme }),
  setSessions: (sessions) => set({ sessions }),
  setActiveSessionId: (id) => set({ activeSessionId: id }),
  setMessages: (messages) => set({ messages }),
  addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),
  updateMessage: (id, content) => set((state) => ({
    messages: state.messages.map(m => m.id === id ? { ...m, content } : m)
  })),
  setStreaming: (isStreaming) => set({ isStreaming }),
}));
