import { sleep } from "../../hooks/hooks";

// Mock getUpcomingDeliveries
export const getUpcomingDeliveries = async () => {
  await sleep(200);

  const data = [
    {
      id: 1,
      change_time: "2026-03-14T12:00:00Z",
      is_regular: true,
      state: "pending",
      supplier_name: "Supplier A",
      supply_date: "2026-03-15",
      type: 1,
    },
    {
      id: 2,
      change_time: "2026-03-14T13:00:00Z",
      is_regular: false,
      state: "completed",
      supplier_name: "Supplier B",
      supply_date: "2026-03-16",
      type: 2,
    },
  ];

  return { data };
};

// Mock postAlert
export const postAlert = async (
  unitId: string,
  id: number,
  button: { button_id: number },
): Promise<{ data: null }> => {
  await sleep(100);
  console.log(`Mock postAlert: unitId=${unitId}, id=${id}`, button);
  return { data: null };
};

// Mock deleteAlert
export const deleteAlert = async (
  unitId: string,
  id: number,
): Promise<{ data: null }> => {
  await sleep(100);
  console.log(`Mock deleteAlert: unitId=${unitId}, id=${id}`);
  return { data: null };
};
