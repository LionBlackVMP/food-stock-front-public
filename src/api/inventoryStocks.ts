import axiosInstance from "./axiosInstance";

export const putExlcudeIngredient = async (
  unitId: string,
  ingredientId: string,
  excludeStatus: any,
) => {
  await axiosInstance.put(
    `unit/${unitId}/exclude_ingredient/${ingredientId}`,
    excludeStatus,
  );
};

export const getStockOverview = async (id: string) => {
  const response = await axiosInstance.get(`unit/${id}/inventory_stocks`);

  return response.data;
};
