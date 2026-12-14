import api from "../../../services/axios";

export const categoriesApi = {
  getAll: async () => {
    const response = await api.get("/admin/Categories");

    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(
      `/admin/Categories/${id}`
    );

    return response.data;
  },

  update: async (id, data) => {
    const response = await api.patch(
      `/admin/Categories/${id}`,
      data
    );

    return response.data;
  },

  toggleStatus: async (id) => {
    const response = await api.patch(
      `/admin/Categories/toggle-status/${id}`
    );

    return response.data;
  },
};