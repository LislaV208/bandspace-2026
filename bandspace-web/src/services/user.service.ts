import { api } from "@/lib/api-client";
import { User } from "@/types/user";

export const getUserProfile = async (): Promise<User> => {
  return api.get<User>("/users/me");
};

// Tutaj w przyszłości dojdą metody typu:
// export const updateUserProfile = (data: Partial<User>) => api.patch('/users/me', data);
