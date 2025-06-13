import { configureStore } from "@reduxjs/toolkit";
import { setupInterceptors } from "@/api/axiosInstance";

import upcomingDeliveries from "./slices/commonTables/upcomingDeliveriesSlice";
import recentArrivals from "./slices/commonTables/recentArrivalsSlice";
import neighborSearch from "./slices/commonTables/neighborSearchSlice";
import clusterSearch from "./slices/commonTables/clusterSearchSlice";
import stockOverview from "./slices/commonTables/stockOverviewSlice";
import orderHelper from "./slices/commonTables/orderHelperSlice";
import revisions from "./slices/commonTables/revisionsSlice";
import tutorial from "./slices/modalSlices/tutorialSlice";
import feedback from "./slices/modalSlices/feedbackSlice";
import welcome from "./slices/modalSlices/welcomeSlice";
import settings from "./slices/unitSettingsSlice";
import invoices from "./slices/invoicesSlice";
import wrapper from "./slices/wrapperSlice";
import units from "./slices/dashboardSlice";
import header from "./slices/headerSlice";
import unit from "./slices/unitSlice";
import auth from "./slices/authSlice";

export const store = configureStore({
  reducer: {
    settings,
    wrapper,
    units,
    unit,
    orderHelper,
    auth,
    stockOverview,
    revisions,
    invoices,
    recentArrivals,
    neighborSearch,
    clusterSearch,
    header,
    tutorial,
    upcomingDeliveries,
    feedback,
    welcome,
  },
});

setupInterceptors(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
