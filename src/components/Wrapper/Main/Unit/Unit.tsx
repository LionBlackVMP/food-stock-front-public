import {FC} from 'react';
import {Button, Card, Col, Container, Row} from '@gravity-ui/uikit';
import {UnitAlerts} from './UnitAlerts';
import {NoStock} from './NoStock';

export const Unit: FC = () => {
    const style = {
        minHeight: '800px',
        margin: '20px 0px',
    };

    const styleRow = {
        justifyContent: 'flex-end',
        margin: '20px 0px',
    };

    return (
        <Container maxWidth="xxl">
            <Row style={styleRow} space="2">
                <Col s="12" m="6" l="2">
                    <Button width="max" view="outlined-info" size="xl">
                        Поиск у соседей
                    </Button>
                </Col>

                <Col s="12" m="6" l="3">
                    <Button width="max" view="outlined-info" size="xl">
                        Настройки подразделения
                    </Button>
                </Col>
            </Row>
            <Row space="2">
                <Col s="12" m="6" l="2">
                    <Button width="max" view="outlined-action" size="xl">
                        Помощник заказа поставки
                    </Button>
                </Col>

                <Col s="12" m="6" l="2">
                    <Button width="max" view="outlined-action" size="xl">
                        Поиск у соседей
                    </Button>
                </Col>

                <Col s="12" m="6" l="2">
                    <Button width="max" view="outlined-action" size="xl">
                        Последние приходы
                    </Button>
                </Col>
                <Col s="12" m="6" l="2">
                    <Button width="max" view="outlined-action" size="xl">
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
                        <UnitAlerts />
                    </Card>
                </Col>

                <Col s="12" l="4">
                    <Card style={style}>
                        <NoStock title={''} description={''} />
                    </Card>
                </Col>

                <Col s="12" l="4">
                    <Card style={style}>
                        <NoStock title={''} description={''} />
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};
