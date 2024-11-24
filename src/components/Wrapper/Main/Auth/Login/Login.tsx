import {FC} from 'react';
import {Button, Card, Checkbox, Col, Row, Select, TextInput} from '@gravity-ui/uikit';

export const Login: FC = () => {
    const textStyle: React.CSSProperties = {
        textAlign: 'center',
        // fontSize: 18,
        // fontWeight: 'bold',
    };

    const rowStyle = {
        padding: '15px',
    };

    const style: React.CSSProperties = {
        minHeight: '120px',
        margin: '50px 0 0 0',
    };
    return (
        <>
            <Card style={style} view="outlined" size="l">
                <Row space="5" style={rowStyle}>
                    <Col s="12" m="12" l="12" style={textStyle}>
                        <h3>DODO IS</h3>
                    </Col>
                    <Col s="12" m="12" l="12">
                        <TextInput size="xl" placeholder="Логин" />
                    </Col>
                    <Col s="12" m="12" l="12">
                        <TextInput size="xl" placeholder="Поставщик" />
                    </Col>
                    <Col s="12" m="12" l="12">
                        <Select
                            options={[
                                {value: 'val_1', content: 'Value 1'},
                                {value: 'val_2', content: 'Value 2'},
                                {value: 'val_3', content: 'Value 3'},
                                {value: 'val_4', content: 'Value 4'},
                            ]}
                            size="xl"
                            width="max"
                            placeholder="Додо Пицца"
                        ></Select>
                    </Col>
                    <Col s="12" m="12" l="12">
                        <Select
                            options={[
                                {value: 'val_1', content: 'Value 1'},
                                {value: 'val_2', content: 'Value 2'},
                                {value: 'val_3', content: 'Value 3'},
                                {value: 'val_4', content: 'Value 4'},
                            ]}
                            size="xl"
                            width="max"
                            placeholder="Россия"
                        ></Select>
                    </Col>
                    <Col s="12" m="12" l="12">
                        <Checkbox size="l" checked>
                            Запомнить
                        </Checkbox>
                    </Col>
                    <Col s="12" m="12" l="12">
                        <Button view="outlined-info" width="max" size="xl">
                            Вход
                        </Button>
                    </Col>
                    <Col s="12" m="12" l="12" style={textStyle}>
                        Или
                    </Col>

                    <Col s="12" m="12" l="12">
                        <Button view="outlined-success" width="max" size="xl">
                            Войти с ключом доступа
                        </Button>
                    </Col>

                    <Col s="12" m="12" l="12" style={textStyle}>
                        Нет страны в списке? <br /> Войти через auth.dodois.com
                    </Col>
                </Row>
            </Card>

            <Card style={style} view="outlined" size="l">
                <Row space="5" style={rowStyle}>
                    <Col s="12" m="12" l="12" style={textStyle}>
                        Войти в трекинг, телевизор или кассу
                    </Col>
                </Row>
            </Card>
        </>
    );
};
