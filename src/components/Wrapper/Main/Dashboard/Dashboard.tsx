import {FC, useEffect} from 'react';
import {Card, Col, Row} from '@gravity-ui/uikit';
import {CardInfo} from './CardInfo';
import {Link} from 'react-router-dom';
import {useSelector} from 'react-redux';
import {RootState} from '@/redux/store';
import {fetchUnits} from '@/redux/slices/dashboardSlice';
import {useAppDispatch} from '@/hooks/hooks';

const style = {
    height: '120px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '15px',
};

const linkStyle = {
    textDecoration: 'none',
    color: 'inherit',
};

const getTheme = (count: number) => {
    if (count === 0) return 'success';
    if (count > 0 && count <= 10) return 'warning';
    if (count > 10) return 'danger';
    return;
};

export const Dashboard: FC = () => {
    const dispatch = useAppDispatch();
    const {data, loading, error} = useSelector((state: RootState) => state.units);

    useEffect(() => {
        // Загружаем данные, только если их нет
        if (data.length === 0) {
            dispatch(fetchUnits());
        }
    }, [dispatch, data.length]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="container">
            <Row space={{s: '4', m: '4', l: '5'}}>
                {data.map((el) => (
                    <Col key={el.id} s="12" m="4" l="3" xxl="2">
                        <Link to={`/unit/${el.id}`} style={linkStyle}>
                            <Card
                                style={style}
                                view="filled"
                                // type="action"
                                theme={getTheme(+el.stops_count)}
                                size="l"
                            >
                                <CardInfo
                                    title={el.name}
                                    description={`Кол-во позиций в стопе: ${el.stops_count}`}
                                />
                            </Card>
                        </Link>
                    </Col>
                ))}
            </Row>
        </div>
    );
};
