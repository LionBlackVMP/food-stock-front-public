import {
    Button,
    Card,
    Col,
    Pagination,
    Row,
    Table,
    TextInput,
    withTableSorting,
} from '@gravity-ui/uikit';
import {FC, useEffect, useMemo, useState} from 'react';
import {useNavigate, useParams, useSearchParams} from 'react-router-dom';

import styles from './Invoices.module.scss';
import {RootState} from '@/redux/store';
import {useSelector} from 'react-redux';
import {getFormattedCurrency, useAppDispatch} from '@/hooks/hooks';
import {fetchInvoices, setPagination, setSearchQuery} from '@/redux/slices/invoicesSlice';

const MyTable = withTableSorting(Table);

export const Invoices: FC = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const {id} = useParams();
    const [searchParams] = useSearchParams();
    const invoiceId = searchParams.get('invoice_number');
    const {filteredData, pagination, searchQuery} = useSelector(
        (state: RootState) => state.invoices,
    );
    const [sum, setSum] = useState(0);

    useEffect(() => {
        console.log(invoiceId);
        if (id && invoiceId) {
            dispatch(fetchInvoices({id, invoiceId}));
        }
    }, [dispatch, invoiceId]);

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

    const columns = useMemo(() => {
        return [
            {
                id: 'stock_name',
                name: 'Название продукта',
                meta: {
                    defaultSortOrder: 'asc',
                    sort: true,
                },
            },
            {
                id: 'price_by_unit',
                name: 'Цена за ед.',
                align: 'end' as 'end',
                template: (item: any) => getFormattedCurrency(item.price_by_unit, 'RUB'),
            },
            {id: 'count', name: 'Кол-во', align: 'end' as 'end'},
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
                            <h2 style={{textAlign: 'center'}}>Страница поставки</h2>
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
                                        onClick={() => navigate(`/unit/${id}/recentarrivals`)}
                                    >
                                        Вернуться обратно
                                    </Button>
                                </Col>
                            </Row>

                            <MyTable data={paginatedData} columns={columns} width="max" />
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
        </>
    );
};
