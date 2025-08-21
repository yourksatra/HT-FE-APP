import api from "@/lib/axios";

export const categoryService = {
  getAll: () => api.get("/categories"),
  getById: (id: string | number) => api.get(`/categories/${id}`),
  create: (data: any) => api.post("/categories", data),
  update: (id: string | number, data: any) => api.put(`/categories/${id}`, data),
  remove: (id: string | number) => api.delete(`/categories/${id}`),
};
