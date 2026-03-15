import { sleep } from "../../hooks/hooks";

// Mock getUnits
export const getUnits = async () => {
  await sleep(200);
  return {
    data: [
      { id: "1", name: "Unit 1", stops_count: "5" },
      { id: "2", name: "Unit 2", stops_count: "3" },
      { id: "3", name: "Unit 3", stops_count: "7" },
    ],
  };
};

// Mock getUnitContent
export const getUnitContent = async () => {
  await sleep(300);
  return {
    data: {
      alerts: [
        {
          id: 1,
          header: "Alert 1",
          text: "Test alert",
          type: 1,
          is_hideable: true,
          buttons: [],
        },
        {
          id: 2,
          header: "Alert 2",
          text: "Another alert",
          type: 2,
          is_hideable: false,
          buttons: [],
        },
      ],
      close_products: [
        {
          days_before_end: 2,
          name: "Milk",
          measurement_unit: "L",
          quantity: 5,
        },
        {
          days_before_end: 3,
          name: "Cheese",
          measurement_unit: "kg",
          quantity: 2,
        },
      ],
      ended_products: [
        { end_time: "2026-03-10", name: "Bread", reason: "Expired" },
        { end_time: "2026-03-12", name: "Butter", reason: "Spoiled" },
      ],
      stop_products_update: "",
      stops_ingredients_update: "",
      close_ingredients_update: "",
    },
  };
};

// Mock getOrderHelper
export const getOrderHelper = async () => {
  await sleep(200);

  const data = [
    {
      days_until_balance_runs_out: 5,
      end_date: "2026-03-20",
      is_stop: false,
      stock_name: "Stock A",
      supplier_name: "Supplier X",
    },
    {
      days_until_balance_runs_out: 0,
      end_date: "2026-03-15",
      is_stop: true,
      stock_name: "Stock B",
      supplier_name: "Supplier Y",
    },
  ];

  return { data };
};

// Mock getRevisions
export const getRevisions = async () => {
  await sleep(200);

  const data = {
    array: [
      {
        id: "1",
        change_date: "2026-03-10 12:00:00",
        end_date: "2026-03-11 12:00:00",
        type_of_periodicity: "weekly",
      },
      {
        id: "2",
        change_date: "2026-03-12 14:30:00",
        end_date: "2026-03-13 14:30:00",
        type_of_periodicity: "monthly",
      },
    ],
  };

  return { data, last_update: new Date().toISOString() };
};

export const getRecentArrivals = async () => {
  await sleep(200);

  const data = {
    array: [
      {
        summ: 100,
        invoice_number: "INV-001",
        supplied_at_local: "2026-03-14 10:30:00",
        supplier_name: "Supplier A",
      },
      {
        summ: 50,
        invoice_number: "INV-002",
        supplied_at_local: "2026-03-13 15:45:00",
        supplier_name: "Supplier B",
      },
      {
        summ: 200,
        invoice_number: "INV-003",
        supplied_at_local: "2026-03-12 09:20:00",
        supplier_name: "Supplier C",
      },
    ],
    summ: 350, // можно посчитать или оставить как мок
    last_update: "2026-03-14 10:30:00",
  };

  return { data };
};

// Mock getInvoices
export const getInvoices = async (invoiceId: string) => {
  await sleep(200);
  return { data: { invoice_number: invoiceId, total: 123.45 } };
};

// Mock getNeighborSearch
export const getNeighborSearch = async () => {
  await sleep(200);
  return {
    data: [
      { id: "1", name: "Neighbor 1" },
      { id: "2", name: "Neighbor 2" },
    ],
  };
};

// Mock getclusterSearch
export const getclusterSearch = async () => {
  await sleep(200);

  const data = [
    {
      id: "1",
      unit_id: "101",
      unit_name: "Unit 101",
      stock_id: "501",
      stock_name: "Stock A",
      quantity: 10,
      measurement_unit: "kg",
      contact_phone: "+1234567890",
      days_until_balance_runs_out: 2,
    },
    {
      id: "2",
      unit_id: "102",
      unit_name: "Unit 102",
      stock_id: "502",
      stock_name: "Stock B",
      quantity: 5,
      measurement_unit: "ltr",
      contact_phone: "+0987654321",
      days_until_balance_runs_out: 5,
    },
  ];

  return { data };
};
