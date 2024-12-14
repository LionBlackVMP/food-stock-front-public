import {
    Button,
    Card,
    Col,
    Pagination,
    Row,
    Table,
    TableSortState,
    TextInput,
    withTableSorting,
} from '@gravity-ui/uikit';
import {FC, useEffect, useMemo} from 'react';
import {useNavigate, useParams} from 'react-router-dom';

import styles from './StockOverview.module.scss';
import {RootState} from '@/redux/store';
import {useSelector} from 'react-redux';
import {
    getFormattedCurrency,
    getLocalNumber,
    getMeasurementUnit,
    setCloseProducts,
    setColor,
    useAppDispatch,
} from '@/hooks/hooks';
import {
    fetchStockOverview,
    setPagination,
    setSearchQuery,
    setSortedData,
    setfilteredData,
} from '@/redux/slices/commonTables/stockOverviewSlice';

const MyTable = withTableSorting(Table);

export const StockOverview: FC = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const {id} = useParams();
    const {filteredData, pagination, searchQuery, summ, data} = useSelector(
        (state: RootState) => state.stockOverview,
    );

    useEffect(() => {
        if (id) dispatch(fetchStockOverview(id));
    }, [dispatch, id]);

    const handleSearchChange = (value: string) => {
        dispatch(setSearchQuery(value));
    };

    const handlePageChange = (page: number) => {
        dispatch(setPagination({...pagination, page}));
    };

    const columns = useMemo(() => {
        return [
            {id: 'name', name: 'Название продукта', meta: {defaultSortOrder: 'desc', sort: true}},
            {id: 'supplier_name', name: 'Поставщик'},
            {
                id: 'quantity',
                name: 'Количество',
                align: 'end' as 'end',
                template: (item: any) =>
                    `${item.quantity} ${getMeasurementUnit(item.measurement_unit)}`,
            },
            {
                id: 'avg_weekday_expense',
                name: 'Средний расход в будни',
                align: 'end' as 'end',
                template: (item: any) => getLocalNumber(item.avg_weekday_expense, item.currency),
            },

            {
                id: 'avg_weekend_expense',
                name: 'Средний расход в выходные',
                align: 'end' as 'end',
                template: (item: any) => getLocalNumber(item.avg_weekend_expense, item.currency),
            },
            {
                id: 'days_until_balance_runs_out',
                name: 'Дата окончания',
                meta: {
                    defaultSortOrder: 'asc',
                    sort: true,
                },

                // sortValue: (item: any) => item,
                template: (item: any) => {
                    const daysLeft = item.days_until_balance_runs_out;
                    const color = setColor(daysLeft);

                    return <span style={{color: color}}>{setCloseProducts(daysLeft)}</span>;
                },
            },
            {
                id: 'price_per_unit',
                name: `Цена за единицу`,
                align: 'end' as 'end',
                template: (item: any) => getFormattedCurrency(item.price_per_unit, item.currency),
            },
            {
                id: 'balance_in_money',
                name: 'Сумма на складе',
                align: 'end' as 'end',
                meta: {
                    defaultSortOrder: 'asc',
                    sort: true,
                },
                sortValue: (item: any) => item.balance_in_money,
                template: (item: any) => getFormattedCurrency(item.balance_in_money, item.currency),
            },
        ];
    }, [filteredData]);

    const paginatedData = useMemo(() => {
        const {page, pageSize} = pagination;
        const startIndex = (page - 1) * pageSize;

        return filteredData.slice(startIndex, startIndex + pageSize);
    }, [filteredData, pagination]);

    const sortValues = (state: TableSortState) => {
        if (state.length === 0) {
            dispatch(setfilteredData(data));

            return searchQuery && handleSearchChange(searchQuery);
        }

        const {order, column}: {order: 'asc' | 'desc'; column: string} = state[0];

        dispatch(setSortedData({order, column}));
    };

    return (
        <>
            <Row space="2">
                <Col />
                <Col s="12">
                    <Card
                        style={{
                            height: '950px',
                            margin: '20px 0',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            padding: '20px',
                        }}
                    >
                        <div>
                            <h2 style={{textAlign: 'center'}}>Складские остатки</h2>
                            <Row
                                space="2"
                                style={{
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    padding: '10px 0',
                                }}
                            >
                                <Col s="6" m="6" l="6">
                                    <TextInput
                                        className={styles.search}
                                        size="xl"
                                        hasClear
                                        placeholder="Поиск по имени"
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => handleSearchChange(e.target.value)}
                                    />
                                </Col>
                                <Col s="6" m="4" l="4" xxl="3" style={{textAlign: 'right'}}>
                                    <Button
                                        width="max"
                                        view="outlined-action"
                                        size="xl"
                                        onClick={() => navigate(`/unit/${id}`)}
                                    >
                                        Вернуться обратно
                                    </Button>
                                </Col>
                            </Row>

                            <MyTable
                                data={paginatedData}
                                columns={columns}
                                onSortStateChange={sortValues}
                                width="max"
                            />
                        </div>
                        <div>
                            <Row space="2" style={{marginTop: 'auto', alignItems: 'center'}}>
                                <Col s="12" m="6">
                                    <Pagination
                                        page={pagination.page}
                                        pageSize={pagination.pageSize}
                                        total={filteredData.length}
                                        onUpdate={handlePageChange}
                                    />
                                </Col>
                                <Col s="12" m="6" style={{textAlign: 'right'}}>
                                    <Card
                                        theme="info"
                                        size="l"
                                        style={{
                                            width: '200px',
                                            height: 'auto',
                                            padding: '10px',
                                            marginLeft: 'auto',
                                            display: 'flex',
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            textAlign: 'center',
                                        }}
                                    >
                                        {filteredData[0]?.currency &&
                                            getFormattedCurrency(
                                                summ ?? 0,
                                                filteredData[0].currency,
                                            )}
                                    </Card>
                                </Col>
                            </Row>
                        </div>
                    </Card>
                    <Col />
                </Col>
                <Col />
            </Row>
        </>
    );
};
