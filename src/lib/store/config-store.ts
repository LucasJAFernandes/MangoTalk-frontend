"use client";

import { create } from "zustand";
import type { PublicConfig } from "@/app/actions/config";

interface ConfigState {
  config: PublicConfig | null;
  loading: boolean;
  setConfig: (config: PublicConfig) => void;
}

export const useConfigStore = create<ConfigState>((set) => ({
  config: null,
  loading: true,
  setConfig: (config) => set({ config, loading: false }),
}));
