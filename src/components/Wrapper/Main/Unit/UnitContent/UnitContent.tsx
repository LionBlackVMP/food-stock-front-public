import {FC} from 'react';
import {Button, Card, Col, Row} from '@gravity-ui/uikit';
import {UnitAlerts} from '../UnitAlerts';
import {Stock} from '../Stock';
import {useNavigate, useParams} from 'react-router-dom';
import {useSelector} from 'react-redux';
import {RootState} from '@/redux/store';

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

const style = {
    minHeight: '800px',
    margin: '20px 0px',
};

const styleRow = {
    justifyContent: 'flex-end',
    padding: '15px 0',
};

const titleStyle = {
    height: '40px',
    padding: '15px 0 5px',
    fontSize: '18px',
    fontWeight: 'bold',
    textAlign: 'center' as const,
};

export const UnitContent: FC = () => {
    const navigate = useNavigate();
    const {id} = useParams();
    const unit = useSelector((state: RootState) => state.unit.initialData);
    const cardData = [
        {title: 'Уведомления', content: <UnitAlerts alerts={unit.alerts} />},
        {
            title: 'Продукты, которые скоро закончатся',
            content: <Stock products={unit.close_products} isEnded={false} />,
        },
        {
            title: 'Продукты в стопе(закончились)',
            content: <Stock products={unit.ended_products} isEnded={true} />,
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
                        onClick={() => navigate(`/unit/${id}/unitsettings`)}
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
                            onClick={() => navigate(`/unit/${id}${route}`)} // динамический путь
                        >
                            {label}
                        </Button>
                    </Col>
                ))}
            </Row>

            <Row space="0">
                {cardData.map(({title, content}, index) => (
                    <Col s="12" l="4" key={index}>
                        <Card style={style}>
                            <Col style={titleStyle}>{title}</Col>
                            {content}
                        </Card>
                    </Col>
                ))}
            </Row>
        </>
    );
};
