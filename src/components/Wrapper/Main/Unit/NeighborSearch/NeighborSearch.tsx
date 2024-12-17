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

import styles from './NeighborSearch.module.scss';
import {RootState} from '@/redux/store';
import {useSelector} from 'react-redux';
import {
    getMeasurementUnit,
    resizeChanged,
    setCloseProducts,
    setColor,
    useAppDispatch,
} from '@/hooks/hooks';
import {
    fetchNeighborSearch,
    setPagination,
    setSearchQuery,
    setSortedData,
    setfilteredData,
} from '@/redux/slices/commonTables/neighborSearchSlice';

const MyTable = withTableSorting(Table);

export const NeighborSearch: FC = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const {id} = useParams();
    const {filteredData, pagination, searchQuery, data} = useSelector(
        (state: RootState) => state.neighborSearch,
    );
    useEffect(() => {
        if (data.length > 0 && searchQuery) {
            dispatch(setSearchQuery(searchQuery));
        }
    }, [data, searchQuery, dispatch]);
    useEffect(() => {
        if (id) dispatch(fetchNeighborSearch(id));
    }, [dispatch, id]);

    useEffect(() => {
        const cleanup = resizeChanged(pagination, filteredData, setPagination, dispatch);
        return cleanup;
    }, [pagination, filteredData, setPagination, dispatch]);

    const paginatedData = useMemo(() => {
        const startIndex = (pagination.page - 1) * pagination.pageSize;
        return filteredData.slice(startIndex, startIndex + pagination.pageSize);
    }, [filteredData, pagination.page, pagination.pageSize]);

    const handleSearchChange = (value: string) => {
        dispatch(setSearchQuery(value));
    };

    const handlePageChange = (page: number) => {
        dispatch(setPagination({...pagination, page}));
    };

    const columns = useMemo(() => {
        return [
            {
                id: 'name',
                name: 'Название продукта',
                meta: {defaultSortOrder: 'desc', sort: true},
            },
            {
                id: 'quantity',
                name: 'Остаток на складе соседа',
                align: 'end' as 'end',
                template: (item: any) =>
                    `${item.quantity} ${getMeasurementUnit(item.measurement_unit)}`,
            },
            {
                id: 'unit_name',
                name: 'Название подразделения соседа',
                meta: {defaultSortOrder: 'desc', sort: true},
            },
            {
                id: 'days_until_balance_runs_out',
                name: 'Дата окончания',
                meta: {
                    defaultSortOrder: 'asc',
                    sort: true,
                },
                template: (item: any) => {
                    const daysLeft = item.days_until_balance_runs_out;
                    const color = setColor(daysLeft);

                    return <span style={{color: color}}>{setCloseProducts(daysLeft)}</span>;
                },
            },
            {
                id: 'contact_phone',
                name: 'Контакты',
                meta: {defaultSortOrder: 'desc', sort: true},
            },
        ];
    }, [filteredData]);

    const sortValues = (state: TableSortState) => {
        if (state.length === 0) {
            dispatch(setfilteredData(data));

            return searchQuery && handleSearchChange(searchQuery);
        }

        const {order, column}: {order: 'asc' | 'desc'; column: string} = state[0];

        dispatch(setSortedData({order, column}));
    };
    const handleRedirect = (url: string) => {
        window.open(url, '_blank');
    };
    return (
        <>
            <Row space="2">
                <Col />
                <Col s="12">
                    <Card className="cardContainer">
                        <div>
                            <h2 style={{textAlign: 'center'}}>Поиск у соседей</h2>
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
                                        onUpdate={(page) => handlePageChange(page)}
                                    />
                                </Col>

                                <Col s="12" m="6" style={{textAlign: 'left'}}>
                                    <Button
                                        width="max"
                                        view="outlined-action"
                                        size="xl"
                                        onClick={() =>
                                            handleRedirect(
                                                'https://docs.google.com/spreadsheets/d/1vLXFeOd9fn8Ee-0QjvXK4aACO_leY8kvW70RjHKrSLc/edit?gid=1674554121#gid=1674554121',
                                            )
                                        }
                                    >
                                        Список альтернативных для покупки ингредиентов
                                    </Button>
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
