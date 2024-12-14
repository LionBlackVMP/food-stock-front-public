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

import styles from './Revisions.module.scss';
import {RootState} from '@/redux/store';
import {useSelector} from 'react-redux';
import {removeSecondsFromDate, useAppDispatch} from '@/hooks/hooks';

import {
    fetchRevisions,
    setPagination,
    setSearchQuery,
    setSortedData,
    setfilteredData,
} from '@/redux/slices/commonTables/revisionsSlice';

const MyTable = withTableSorting(Table);

export const Revisions: FC = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const {id} = useParams();
    const {filteredData, pagination, searchQuery, data} = useSelector(
        (state: RootState) => state.revisions,
    );

    useEffect(() => {
        if (id) dispatch(fetchRevisions(id));
    }, [dispatch, id]);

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

    const translatePeriod = (period: string): string => {
        if (period === 'Day') return 'День';
        if (period === 'Week') return 'Неделя';
        if (period === 'Mouth') return 'Месяц';
        return period;
    };
    const columns = useMemo(() => {
        return [
            {
                id: 'end_date',
                name: 'Дата и время завершения ревизии',
                template: (row: any) => removeSecondsFromDate(row.end_date),
            },
            {
                id: 'change_date',
                name: 'Дата изменения ревизии',
                template: (row: any) => removeSecondsFromDate(row.change_date),
            },
            {
                id: 'type_of_periodicity',
                name: 'Период ревизии',
                template: (row: any) => translatePeriod(row.type_of_periodicity),
            },
            {id: 'id', name: 'id ревизии'},
            {id: '', name: 'Итого потери'},
        ];
    }, [filteredData]);

    return (
        <>
            <Row space="2">
                <Col />
                <Col l="12" xl="11" xxl="10" xxxl="7">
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
                            <h2 style={{textAlign: 'center'}}>Последние ревизии</h2>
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
                                    {/* <Card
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
                                    </Card> */}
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
