import { BaseState, initialBaseState } from "@/types/base-store";
import { Band } from "@/types/band";
import { bandsApi } from "./bands.api";
import { create } from "zustand";
import { getErrorMessage } from "@/lib/errors";

interface BandsState extends BaseState<Band[]> {
    createBand: (name: string) => Promise<void>;
    getBands: () => Promise<void>;
  }

  export const useBandsStore = create<BandsState>((set) => ({
    ...initialBaseState<Band[]>(),
    createBand: async (name: string) => {
      try {
        set({ isLoading: true, error: null });
        const band = await bandsApi.createBand(name);
        set((state) => ({ data: [...state.data || [], band] }));
        set({ isLoading: false });
      } catch (error) {
        set({ isLoading: false, error: getErrorMessage(error) });
      }
    },
    getBands: async () => {
      try {
        set({ isLoading: true, error: null });
        const bands = await bandsApi.getBands();
        set({ data: bands, isLoading: false });
      } catch (error) {
        set({ isLoading: false, error: getErrorMessage(error) });
      }
    },
  }));