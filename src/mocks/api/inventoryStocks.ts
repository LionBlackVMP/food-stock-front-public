import { sleep } from "../../hooks/hooks";

// Мок getStockOverview
export const getStockOverview = async () => {
  await sleep(200);

  const data = {
    array: [
      {
        id: "1",
        name: "Tomatoes",
        supplier_name: "Supplier A",
        quantity: 20,
        days_until_balance_runs_out: 2,
        avg_weekday_expense: 5,
        avg_weekend_expense: 8,
        balance_in_money: 100,
        price_per_unit: 5,
        currency: "USD",
        is_exclude: false,
        is_stopped: false,
        measurement_unit: "kg",
      },
      {
        id: "2",
        name: "Cucumbers",
        supplier_name: "Supplier B",
        quantity: 10,
        days_until_balance_runs_out: 5,
        avg_weekday_expense: 3,
        avg_weekend_expense: 4,
        balance_in_money: 30,
        price_per_unit: 3,
        currency: "USD",
        is_exclude: false,
        is_stopped: false,
        measurement_unit: "kg",
      },
    ],
  };

  return { data, last_update: new Date().toISOString() };
};

// Мок putExlcudeIngredient
export const putExlcudeIngredient = async (
  unitId: string,
  ingredientId: string,
  excludeStatus: { is_exclude: boolean },
) => {
  await sleep(100);

  return {
    ingredientId,
    excludeStatus,
  };
};
