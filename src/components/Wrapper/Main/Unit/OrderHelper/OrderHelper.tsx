import {
    Button,
    Card,
    Col,
    Row,
    Table,
    TextInput,
    withTableSelection,
    withTableSorting,
} from '@gravity-ui/uikit';
import {FC, useState} from 'react';
// import {useDispatch, useSelector} from 'react-redux';
// import {AppDispatch, RootState} from '../../../../../redux/store';
import {useNavigate} from 'react-router-dom';

import styles from './OrderHelper.module.scss';
const MyTable = withTableSorting(withTableSelection(Table));

const columns = [
    {id: 'name', name: 'Имя поставщика', meta: {defaultSortOrder: 'desc', sort: true}},
    {id: 'product', name: 'Название продукта'},
    {id: 'date', name: 'Закончился/когда закончится'},
];

const data = [
    {id: '1', name: 'Овощи и фрукты ', product: 'Морковка', selected: true, date: '11.7.2025'},
    {id: '2', name: 'Кока кола', product: 'кола', selected: true, date: '11.1.2025'},
    {id: '3', name: 'Бургерс компани', product: 'Бургеры', selected: true, date: '11.7.2025'},
];
export const OrderHelper: FC = () => {
    const navigate = useNavigate();
    // const dispatch = useDispatch<AppDispatch>();
    // const data = useSelector((state: RootState) => state.unitSettings.initialData);
    const [selectedRow, setSelectedRow] = useState<string[]>([]);
    const [scheduleData, setScheduleData] = useState(data);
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
        console.log(scheduleData);
        return data.filter((item) => item.name.toLowerCase().includes(query.toLowerCase()));
    };

    const filteredData = filterData(searchQuery);

    return (
        <>
            <Row style={container} space="2">
                <Col />
                <Col s="11" m="10" l="8" xl="7" xxl="6" xxxl="5">
                    <Card style={card}>
                        <Row style={navigates} space="5">
                            <Col style={text} s="7">
                                На этой странице вы можете отметить необходимые вам продукты для
                                удобства при оформлении поставки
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
                                    onSelectionChange={(ids: string[]) => {
                                        setSelectedRow(ids);
                                        setScheduleData((prev) =>
                                            prev.map((row) => ({
                                                ...row,
                                                selected: ids.includes(row.id),
                                            })),
                                        );
                                    }}
                                    selectedIds={selectedRow}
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
