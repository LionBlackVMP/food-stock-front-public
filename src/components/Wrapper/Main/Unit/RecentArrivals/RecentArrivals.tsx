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
import {FC, useEffect, useMemo, useState} from 'react';
import {Outlet, useNavigate, useParams} from 'react-router-dom';

import styles from './RecentArrivals.module.scss';
import {RootState} from '@/redux/store';
import {useSelector} from 'react-redux';
import {getFormattedCurrency, removeSecondsFromDate, setColor, useAppDispatch} from '@/hooks/hooks';
import {
    fetchRecentArrivals,
    setPagination,
    setSearchQuery,
    setSortedData,
    setfilteredData,
} from '@/redux/slices/commonTables/recentArrivalsSlice';

const MyTable = withTableSorting(Table);

export const RecentArrivals: FC = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const {id} = useParams();
    const {filteredData, pagination, searchQuery, data} = useSelector(
        (state: RootState) => state.recentArrivals,
    );
    const [sum, setSum] = useState(0);

    useEffect(() => {
        if (id) dispatch(fetchRecentArrivals(id));
    }, [dispatch, id]);

    useEffect(() => {
        const totalSum = filteredData.reduce((acc, item) => acc + item.summ, 0);
        setSum(totalSum);
    }, [filteredData]);

    const handleSearchChange = (value: string) => {
        dispatch(setSearchQuery(value));
    };

    const handlePageChange = (page: number) => {
        dispatch(setPagination({...pagination, page}));
    };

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

    const columns = useMemo(() => {
        return [
            {
                id: 'supplied_at_local',
                name: 'Дата приёма',
                meta: {
                    defaultSortOrder: 'asc',
                    sort: true,
                },
                sortValue: (item: any) => item.supplied_at_local,
                template: (item: any) => {
                    const daysLeft = item.supplied_at_local;
                    const color = setColor(daysLeft);

                    return <span style={{color: color}}>{removeSecondsFromDate(daysLeft)}</span>;
                },
            },
            {id: 'invoice_number', name: 'Номер'},
            {id: 'supplier_name', name: 'Поставщик'},
            {
                id: 'summ',
                name: 'Сумма',
                align: 'end' as 'end',
                meta: {
                    defaultSortOrder: 'asc',
                    sort: true,
                },
                sortValue: (item: any) => item.summ,
                template: (item: any) => getFormattedCurrency(item.summ, 'RUB'),
            },
            {
                id: '',
                name: '',
                template: (item: any) => (
                    <Button
                        width="max"
                        view="outlined-action"
                        size="m"
                        onClick={() =>
                            navigate(
                                `/unit/${id}/recentarrivals/invoice?invoice_number=${encodeURIComponent(item.invoice_number)}`,
                            )
                        }
                    >
                        Посмотреть поставку
                    </Button>
                ),
            },
        ];
    }, []);

    return (
        <>
            <Row space="2">
                <Col />
                <Col s="12" l="10" xxl="8" xxxl="6">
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
                            <h2 style={{textAlign: 'center'}}>Последние приходы</h2>
                            <Row
                                space="2"
                                style={{
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    padding: '20px 0',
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
                                width="max"
                                onSortStateChange={sortValues}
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
                                        {getFormattedCurrency(sum, 'RUB')}
                                    </Card>
                                </Col>
                            </Row>
                        </div>
                    </Card>
                    <Col />
                </Col>
                <Col />
            </Row>
            <Outlet />
        </>
    );
};
