import api from "@/lib/axios";

export const articleService = {
  getAll: () => api.get("/articles"),
  getById: (id: string | number) => api.get(`/articles/${id}`),
  create: (data: any) => api.post("/articles", data),
  update: (id: string | number, data: any) => api.put(`/articles/${id}`, data),
  remove: (id: string | number) => api.delete(`/articles/${id}`),
};
