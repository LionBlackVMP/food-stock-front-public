import axiosInstance from './axiosInstance';

export const getUnits = async () => {
    try {
        const response = await axiosInstance.get('units');
        return response.data;
    } catch (error) {
        console.log(error);
    }
};

export const getUnitContent = async (id: string) => {
    try {
        const response = await axiosInstance.get(`unit/${id}`);
        return response.data;
    } catch (error) {
        console.log(error);
    }
};

export const getOrderHelper = async (id: string) => {
    try {
        const response = await axiosInstance.get(`unit/${id}/accounting`);
        return response.data;
    } catch (error) {
        console.log(error);
    }
};

export const getStockOverview = async (id: string) => {
    try {
        const response = await axiosInstance.get(`unit/${id}/inventory_stocks`);
        return response.data;
    } catch (error) {
        console.log(error);
    }
};

export const getRevisions = async (id: string) => {
    try {
        const response = await axiosInstance.get(`unit/${id}/revisions`);
        return response.data;
    } catch (error) {
        console.log(error);
    }
};

export const getUnitSettings = async (id: string) => {
    try {
        const response = await axiosInstance.get(`unit/${id}/settings`);

        // const fakeApiResponse = {
        //     data: {
        //         contact_phone: '+123456789',
        //         revision_frequency: 7,
        //         suppliers: [
        //             {
        //                 frequency_income: true,
        //                 id: 1,
        //                 income_schedule: [
        //                     {
        //                         day_id: 1,
        //                         end_time: '18:00',
        //                         start_time: '09:00',
        //                     },
        //                     {
        //                         day_id: 3,
        //                         end_time: '20:00',
        //                         start_time: '10:00',
        //                     },
        //                 ],
        //                 name: 'Supplier A',
        //                 seconds_before_order: '360009',
        //                 stock_name: 'Main Warehouse',
        //                 supplier_id: 'SUP123',
        //             },
        //             {
        //                 frequency_income: false,
        //                 id: 2,
        //                 income_schedule: [
        //                     {
        //                         day_id: 2,
        //                         end_time: '17:00',
        //                         start_time: '08:00',
        //                     },
        //                 ],
        //                 name: 'Supplier B',
        //                 seconds_before_order: '7200',
        //                 stock_name: 'Secondary Warehouse',
        //                 supplier_id: 'SUP456',
        //             },
        //         ],
        //     },
        // };
        return response.data;
        // return fakeApiResponse;
    } catch (error) {
        console.log(error);
    }
};

export const getAvailableSuppliers = async (unitId: string) => {
    const response = await axiosInstance.get(`unit/${unitId}/available_suppliers`);
    return response.data;
};

export const deleteSuplier = async (unitId: string, id: number) => {
    try {
        const response = await axiosInstance.delete(`unit/${unitId}/settings/${id}`);

        return response.data;
    } catch (error) {
        console.log(error);
    }
};

export const getRecentArrivals = async (id: string) => {
    const response = await axiosInstance.get(`unit/${id}/last_incomes`);
    return response.data;
};

export const getInvoices = async (id: string, invoiceId: string) => {
    const response = await axiosInstance.get(`unit/${id}/last_incomes/invoice`, {
        params: {
            invoice_number: invoiceId,
        },
    });

    return response.data;
};

export const getNeighborSearch = async (id: string) => {
    const response = await axiosInstance.get(`unit/${id}/neighbours`);
    return response.data;
};
