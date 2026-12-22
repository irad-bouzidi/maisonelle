"use client";

import { create } from "zustand";

interface UiState {
  searchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
}

/** Ephemeral UI state shared by the header and overlays (not persisted). */
export const useUiStore = create<UiState>((set) => ({
  searchOpen: false,
  openSearch: () => set({ searchOpen: true }),
  closeSearch: () => set({ searchOpen: false }),
}));
