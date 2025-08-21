import api from "@/lib/axios";

export const authService = {
  login: (data: { username: string; password: string }) =>
    api.post("/auth/login", data),

  register: (data: { username: string; password: string; role: "User" | "Admin" }) =>
    api.post("/auth/register", data),
};
