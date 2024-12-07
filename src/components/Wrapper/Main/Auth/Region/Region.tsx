import {FC} from 'react';
import {Button, Card, Col, Row} from '@gravity-ui/uikit';
import {Link} from 'react-router-dom';

export const Region: FC = () => {
    const textStyle: React.CSSProperties = {
        padding: '30px 0',
        textAlign: 'center',
        fontSize: 18,
        fontWeight: 'bold',
    };
    const style: React.CSSProperties = {
        minHeight: '120px',
    };

    return (
        <Card style={style} view="outlined" size="l">
            <Row space="2">
                <Col />
                <Col s="10" style={textStyle}>
                    <Row space="5">
                        <Col s="12">Выберите ваш регион</Col>
                        <Col s="12" />
                        <Col s="6" m="6">
                            <Link to={'https://fc-stage.anrera.ru/backend/api/v1/enter/io'}>
                                <Button view="outlined-action" width="max" size="xl">
                                    СНГ
                                </Button>
                            </Link>
                        </Col>

                        <Col s="6" m="6">
                            <Link to={'https://fc-stage.anrera.ru/backend/api/v1/enter/com'}>
                                <Button view="outlined-action" width="max" size="xl">
                                    Другие страны
                                </Button>
                            </Link>
                        </Col>
                    </Row>
                </Col>

                <Col />
            </Row>
        </Card>
    );
};
