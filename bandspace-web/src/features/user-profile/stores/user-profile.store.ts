import { userProfileApi } from "@/features/user-profile/api/user-profile.api";
import { getErrorMessage } from "@/lib/errors";
import { BaseState, initialBaseState } from "@/types/base-store";
import { User } from "@/types/user";
import { create } from "zustand";

interface UserProfileState extends BaseState<User> {
  loadProfile: () => Promise<void>;
  reset: () => void;
}

export const useUserProfileStore = create<UserProfileState>((set) => ({
  ...initialBaseState<User>(),

  loadProfile: async () => {
    try {
      set({ isLoading: true, error: null });
      const profile = await userProfileApi.getCurrentUserProfile();
      set({ data: profile, isLoading: false });
    } catch (error) {
      set({ isLoading: false, error: getErrorMessage(error) });
    }
  },

  reset: () => set(initialBaseState<User>()),
}));
