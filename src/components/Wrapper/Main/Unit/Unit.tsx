import {FC} from 'react';
import {Button, Card, Col, Row} from '@gravity-ui/uikit';
import {UnitAlerts} from './UnitAlerts';
import {NoStock} from './NoStock';
import {Outlet, useNavigate} from 'react-router-dom';

export const Unit: FC = () => {
    const navigate = useNavigate();

    const style = {
        minHeight: '800px',
        margin: '20px 0px',
    };

    const styleRow = {
        justifyContent: 'flex-end',
        padding: '15px 0',
    };

    const handleSettingsClick = () => {
        navigate('/unit/unitsettings');
    };

    if (location.pathname === '/unit/unitsettings') return <Outlet />;

    return (
        <div>
            <Row style={styleRow} space="2">
                <Col s="12" m="6" l="3">
                    <Button
                        width="max"
                        view="outlined-info"
                        size="xl"
                        onClick={handleSettingsClick}
                    >
                        Настройки подразделения
                    </Button>
                </Col>
            </Row>
            <Row space="2">
                <Col s="12" m="6" l="2">
                    <Button
                        width="max"
                        view="outlined-action"
                        size="xl"
                        onClick={() => navigate('/unit/orderhelper')}
                    >
                        Помощник заказа поставки
                    </Button>
                </Col>

                <Col s="12" m="6" l="2">
                    <Button
                        width="max"
                        view="outlined-action"
                        size="xl"
                        onClick={() => navigate('/unit/neighborsearch')}
                    >
                        Поиск у соседей
                    </Button>
                </Col>

                <Col s="12" m="6" l="2">
                    <Button
                        width="max"
                        view="outlined-action"
                        size="xl"
                        onClick={() => navigate('/unit/recentarrivals')}
                    >
                        Последние приходы
                    </Button>
                </Col>
                <Col s="12" m="6" l="2">
                    <Button
                        width="max"
                        view="outlined-action"
                        size="xl"
                        onClick={() => navigate('/unit/stockoverview')}
                    >
                        Складские остатки
                    </Button>
                </Col>
                <Col s="12" m="6" l="2">
                    <Button width="max" view="outlined-action" size="xl">
                        Последние ревизии
                    </Button>
                </Col>
                <Col s="12" m="6" l="2">
                    <Button width="max" view="outlined-action" size="xl">
                        Калькулятор ВЗ
                    </Button>
                </Col>
            </Row>

            <Row space="0">
                <Col s="12" l="4">
                    <Card style={style}>
                        <Col
                            style={{
                                height: '40px',
                                padding: '15px 0 5px',
                                fontSize: '18px',
                                fontWeight: 'bold',
                                textAlign: 'center',
                            }}
                        >
                            Уведомления
                        </Col>
                        <UnitAlerts />
                    </Card>
                </Col>

                <Col s="12" l="4">
                    <Card style={style}>
                        <Col
                            style={{
                                height: '40px',
                                padding: '15px  5px 5px',
                                fontSize: '18px',
                                fontWeight: 'bold',
                                textAlign: 'center',
                            }}
                        >
                            Продукты, которые скоро закончатся
                        </Col>
                        <NoStock title={''} description={''} />
                    </Card>
                </Col>

                <Col s="12" l="4">
                    <Card style={style}>
                        <Col
                            style={{
                                height: '40px',
                                padding: '15px 0 5px',
                                fontSize: '18px',
                                fontWeight: 'bold',
                                textAlign: 'center',
                            }}
                        >
                            Продукты в стопе(закончились)
                        </Col>
                        <NoStock title={''} description={''} />
                    </Card>
                </Col>
            </Row>
        </div>
    );
};
