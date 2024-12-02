import {Button, Card, Col, Row, Table, TextInput, withTableSorting} from '@gravity-ui/uikit';
import {FC, useState} from 'react';
// import {useDispatch, useSelector} from 'react-redux';
// import {AppDispatch, RootState} from '../../../../../redux/store';
import {useNavigate} from 'react-router-dom';

import styles from './RecentArrivals.module.scss';
const MyTable = withTableSorting(Table);

const columns = [
    {id: 'name', name: 'Дата приёма', meta: {defaultSortOrder: 'desc', sort: true}},
    {id: 'product', name: 'Номер'},
    {id: 'date', name: 'Поставщик'},
    {id: 'йцу', name: 'Куда (склад)'},
    {id: 'йцФЫВу', name: 'Сумма'},
    {
        id: 'contact',
        name: '',
        template: () => (
            <Button width="max" view="outlined-action" size="l">
                Посмотреть поставку
            </Button>
        ),
    },
];

const data = [
    {id: '1', name: 'Овощи и фрукты ', product: 'Морковка', selected: true, date: '11.7.2025'},
    {id: '2', name: 'Кока кола', product: 'кола', selected: true, date: '11.1.2025'},
    {id: '3', name: 'Бургерс компани', product: 'Бургеры', selected: true, date: '11.7.2025'},
];

export const RecentArrivals: FC = () => {
    const navigate = useNavigate();
    // const dispatch = useDispatch<AppDispatch>();
    // const data = useSelector((state: RootState) => state.unitSettings.initialData);
    const [searchQuery, setSearchQuery] = useState('');

    const container = {
        padding: '100px 0',
    };
    const card = {
        minHeight: '400px',
        margin: '20px 0px',
        padding: '20px',
    };

    const navigates = {
        padding: '20px 0 30px',
    };

    const text: React.CSSProperties = {
        textAlign: 'center',
    };

    const filterData = (query: string) => {
        return data.filter((item) => item.name.toLowerCase().includes(query.toLowerCase()));
    };

    const filteredData = filterData(searchQuery);
    return (
        <>
            <Row style={container} space="2">
                <Col />
                <Col s="11" m="10" l="9" xl="8" xxl="7" xxxl="6">
                    <Card style={card}>
                        <Row style={navigates} space="5">
                            <Col style={text} s="7">
                                контент текстовый здесь
                            </Col>
                            <Col s="5" m="4" l="4" xxxl="3">
                                <Button
                                    width="max"
                                    view="outlined-action"
                                    size="xl"
                                    onClick={() => navigate('/unit')}
                                >
                                    Вернуться обратно
                                </Button>
                            </Col>
                        </Row>
                        <Col s="12">
                            <Card view="clear">
                                <Col className={styles.search} s="12">
                                    <TextInput
                                        size="xl"
                                        hasClear
                                        placeholder="Поиск по имени"
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </Col>

                                <MyTable
                                    data={filteredData}
                                    columns={columns}
                                    // className={styles.child}
                                />
                            </Card>
                        </Col>
                    </Card>
                    <Col />
                </Col>
                <Col />
            </Row>
        </>
    );
};
