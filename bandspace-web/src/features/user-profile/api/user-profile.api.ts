import { api } from "@/lib/api-client";
import { User } from "@/types/user";


export const userProfileApi = {
  getCurrentUserProfile: async (): Promise<User> => {
    return api.get<User>("/users/me");
  },
};