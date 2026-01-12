type LoginPayload = {
  idToken: string;
};

export const authApi = {
  login: async (payload: LoginPayload): Promise<void> => {
    await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  },
  logout: async (): Promise<void> => {
    await fetch("/api/auth/logout", { method: "POST" });
  },
};
