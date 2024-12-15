import {FC, useEffect} from 'react';
import {Button, Card, Col, Pagination, Row} from '@gravity-ui/uikit';
import {UnitAlerts} from '../UnitAlerts';
import {Stock} from '../Stock';
import {useNavigate, useParams} from 'react-router-dom';
import {useSelector} from 'react-redux';
import {RootState} from '@/redux/store';
import {useAppDispatch} from '@/hooks/hooks';
import {
    fetchUnitContent,
    setAlertsPagination,
    setClosePagination,
    setEndedPagination,
    setFilteredAlerts,
    setFilteredCloseProducts,
    setFilteredEndedProducts,
} from '@/redux/slices/unitSlice';

interface ButtonData {
    label: string;
    route: string;
}

const buttonsData: ButtonData[] = [
    {label: 'Помощник заказа поставки', route: '/orderhelper'},
    {label: 'Поиск у соседей', route: '/neighborsearch'},
    {label: 'Последние приходы', route: '/recentarrivals'},
    {label: 'Складские остатки', route: '/stockoverview'},
    {label: 'Последние ревизии', route: '/revisions'},
    {label: 'Калькулятор ВЗ', route: ''},
];

const style: React.CSSProperties = {
    height: '76vh',
    margin: '0 10px 5px',
    display: 'flex',
    flexDirection: 'column',
    alignSelf: 'flex-start',
};

const styleRow = {
    justifyContent: 'flex-end',
    padding: '15px 0',
};

const titleStyle = {
    height: '40px',
    padding: '15px 7px 5px',
    fontSize: '18px',
    fontWeight: 'bold',
    flexGrow: '0',
    // textAlign: 'center' as const,
};

export const UnitContent: FC = () => {
    const navigate = useNavigate();
    const {id} = useParams();
    const dispatch = useAppDispatch();
    const {
        unit,
        alertsPagination,
        closePagination,
        endedPagination,
        filteredAlerts,
        filteredCloseProducts,
        filteredEndedProducts,
    } = useSelector((state: RootState) => state.unit);

    useEffect(() => {
        if (id) dispatch(fetchUnitContent(id));
    }, [dispatch]);

    useEffect(() => {
        dispatch(setFilteredAlerts());
        dispatch(setFilteredCloseProducts());
        dispatch(setFilteredEndedProducts());
    }, [alertsPagination, closePagination, endedPagination, unit]);

    const handlePaginationUpdate = (
        type: 'alerts' | 'close' | 'ended',
        page: number,
        pageSize: number,
    ) => {
        if (type === 'alerts') {
            dispatch(setAlertsPagination({page, pageSize}));
            dispatch(setFilteredAlerts());
        } else if (type === 'close') {
            dispatch(setClosePagination({page, pageSize}));
            dispatch(setFilteredCloseProducts());
        } else if (type === 'ended') {
            dispatch(setEndedPagination({page, pageSize}));
            dispatch(setFilteredEndedProducts());
        }
    };

    const renderPagination = (
        type: 'alerts' | 'close' | 'ended',
        page: number,
        pageSize: number,
        total: number | undefined,
    ) => (
        <div
            style={{
                marginTop: 'auto',
                display: 'flex',
                justifyContent: 'center',
            }}
        >
            <Pagination
                page={page}
                pageSize={pageSize}
                total={total}
                onUpdate={(page, pageSize) => handlePaginationUpdate(type, page, pageSize)}
                size="l"
            />
        </div>
    );

    const cardData = [
        {
            title: 'Уведомления',
            content: (
                <>
                    <UnitAlerts alerts={filteredAlerts} />
                    {renderPagination(
                        'alerts',
                        alertsPagination.page,
                        alertsPagination.pageSize,
                        unit?.alerts.length,
                    )}
                </>
            ),
        },
        {
            title: 'Cкоро закончатся',
            content: (
                <>
                    <Stock products={filteredCloseProducts} isEnded={false} />
                    {renderPagination(
                        'close',
                        closePagination.page,
                        closePagination.pageSize,
                        unit?.close_products.length,
                    )}
                </>
            ),
        },
        {
            title: 'Продукты в стопе',
            content: (
                <>
                    <Stock products={filteredEndedProducts} isEnded={true} />
                    {renderPagination(
                        'ended',
                        endedPagination.page,
                        endedPagination.pageSize,
                        unit?.ended_products.length,
                    )}
                </>
            ),
        },
    ];

    return (
        <>
            <Row style={styleRow} space="2">
                <Col s="12" m="6" l="3">
                    <Button
                        width="max"
                        view="outlined-info"
                        size="xl"
                        onClick={() => navigate(`/unit/${id}/settings`)}
                    >
                        Настройки подразделения
                    </Button>
                </Col>
            </Row>
            <Row space="2">
                {buttonsData.map(({label, route}) => (
                    <Col s="12" m="6" l="2" key={route}>
                        <Button
                            width="max"
                            view="outlined-action"
                            size="xl"
                            onClick={() => navigate(`/unit/${id}${route}`)}
                        >
                            {label}
                        </Button>
                    </Col>
                ))}
            </Row>

            <Card style={{marginTop: '15px'}}>
                <Row space="0">
                    {cardData.map(({title, content}, index) => (
                        <Col s="12" l="4" key={index}>
                            <Card view="clear" style={style}>
                                <Col style={titleStyle}>{title}</Col>
                                {content}
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Card>
        </>
    );
};
