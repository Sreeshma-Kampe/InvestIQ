import { create } from 'zustand'

export const useStore = create((set) => ({
  chatMessages: [],
  addChat: (msg) => set((s) => ({ chatMessages: [...s.chatMessages, msg] })),
  clearChat: () => set({ chatMessages: [] }),

  selectedPattern: null,
  setSelectedPattern: (p) => set({ selectedPattern: p }),

  agentsRunning: false,
  setAgentsRunning: (v) => set({ agentsRunning: v }),
}))
