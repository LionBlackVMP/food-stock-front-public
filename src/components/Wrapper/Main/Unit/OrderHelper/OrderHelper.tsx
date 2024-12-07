import {
    Button,
    Card,
    Col,
    Modal,
    Row,
    Table,
    TextInput,
    withTableSelection,
    withTableSorting,
} from '@gravity-ui/uikit';
import {FC, useState} from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import {useDispatch, useSelector} from 'react-redux';

import styles from './OrderHelper.module.scss';
import {RootState} from '@/redux/store';
import {deleteRows} from '../../../../../redux/slices/orderHelperSlice';

const MyTable = withTableSorting(withTableSelection(Table));

const columns = [
    {id: 'supplier_name', name: 'Имя поставщика', meta: {defaultSortOrder: 'desc', sort: true}},
    {id: 'stock_name', name: 'Название склада'},
    {id: 'end_date', name: 'Когда закончится'},
];

export const OrderHelper: FC = () => {
    const navigate = useNavigate();
    const {id} = useParams();
    const dispatch = useDispatch();

    const orderHelperData = useSelector((state: RootState) => state.orderHelper.initialData);

    const [selectedRow, setSelectedRow] = useState<string[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [open, setOpen] = useState(false);

    const card = {
        minHeight: '400px',
        margin: '20px 0px',
        padding: '20px',
    };
    const text: React.CSSProperties = {
        textAlign: 'center',
    };

    const filterData = (query: string) => {
        return orderHelperData.filter((item) =>
            item.supplier_name.toLowerCase().includes(query.toLowerCase()),
        );
    };

    const filteredData = filterData(searchQuery);

    const handleDelete = () => {
        const idsToDelete = selectedRow.map(Number);

        // Вызываем экшен удаления
        dispatch(deleteRows(idsToDelete));

        // Закрываем модальное окно
        setOpen(false);
    };

    return (
        <>
            <Row space="2">
                <Col />
                <Col s="11" m="10" l="8" xl="7" xxl="6" xxxl="5">
                    <Card style={card}>
                        <Row space="5">
                            <Col style={text} s="12">
                                <h2>Помощник заказа поставки</h2>
                            </Col>
                        </Row>

                        <Row style={{padding: '20px 0 30px'}} space="5">
                            <Col style={text} s="7">
                                На этой странице вы можете отметить необходимые вам продукты для
                                удобства при оформлении поставки
                            </Col>
                            <Col s="5" m="4" l="4" xxxl="3">
                                <Button
                                    width="max"
                                    view="outlined-action"
                                    size="xl"
                                    onClick={() => navigate(`/unit/${id}`)}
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
                                        placeholder="Поиск по имени поставщика"
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </Col>

                                <MyTable
                                    data={filteredData}
                                    columns={columns}
                                    onSelectionChange={(ids: string[]) => setSelectedRow(ids)}
                                    selectedIds={selectedRow}
                                />

                                <Row space="5">
                                    <Col s="7" />
                                    <Col s="5" m="4" l="4" xxxl="3">
                                        <Button
                                            width="max"
                                            view="outlined-success"
                                            size="xl"
                                            onClick={() => setOpen(true)}
                                        >
                                            Учесть все
                                        </Button>
                                    </Col>
                                </Row>
                                {open && (
                                    <Modal open={open} onClose={() => setOpen(false)}>
                                        <Card
                                            style={{
                                                minHeight: '220px',
                                                maxWidth: '500px',
                                                margin: '20px 0px',
                                                padding: '30px 20px',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                justifyContent: 'space-between',
                                            }}
                                        >
                                            <Row space="5">
                                                <Col style={text} s="12">
                                                    Вы действительно учли все необходимые вам
                                                    продукты?
                                                </Col>
                                                <Col style={text} s="12">
                                                    После подтверждения эти продукты будут удалены
                                                    из списка
                                                </Col>
                                            </Row>
                                            <Row space="5" style={{marginTop: 'auto'}}>
                                                <Col s="5" m="4">
                                                    <Button
                                                        width="max"
                                                        view="outlined-success"
                                                        size="xl"
                                                        onClick={handleDelete}
                                                    >
                                                        Да
                                                    </Button>
                                                </Col>
                                                <Col s="2" m="4" />
                                                <Col s="5" m="4">
                                                    <Button
                                                        width="max"
                                                        view="outlined-danger"
                                                        size="xl"
                                                        onClick={() => setOpen(false)}
                                                    >
                                                        Нет
                                                    </Button>
                                                </Col>
                                            </Row>
                                        </Card>
                                    </Modal>
                                )}
                            </Card>
                        </Col>
                    </Card>
                </Col>
                <Col />
            </Row>
        </>
    );
};
