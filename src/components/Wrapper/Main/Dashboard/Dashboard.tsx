import {FC} from 'react';
import {Card, Col, Container, Row} from '@gravity-ui/uikit';
import {CardInfo} from './CardInfo';
import {Link} from 'react-router-dom';

const style = {
    // minWidth: '300px',
    height: '120px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '5px',
    padding: '15px',
};

export const Dashboard: FC = () => {
    return (
        <div>
            <Container maxWidth="xxl">
                <Row space={{s: '1', m: '1', l: '5'}}>
                    <Col s="12" m="4" l="3">
                        <Link to="/unit">
                            <Card style={style} theme="normal" size="l">
                                <CardInfo
                                    title="Название подразделения"
                                    description="Описание карточки"
                                />
                            </Card>
                        </Link>
                    </Col>

                    <Col s="12" m="4" l="3">
                        <Card style={style} theme="normal" size="l">
                            <CardInfo
                                title="Название подразделения"
                                description="Описание карточки"
                            />
                        </Card>
                    </Col>

                    <Col s="12" m="4" l="3">
                        <Card style={style} theme="normal" size="l">
                            <CardInfo
                                title="Название подразделения"
                                description="Описание карточки"
                            />
                        </Card>
                    </Col>

                    <Col s="12" m="4" l="3">
                        <Card style={style} theme="normal" size="l">
                            <CardInfo
                                title="Название подразделения"
                                description="Описание карточки"
                            />
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};
