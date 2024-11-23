import {
    Button,
    Card,
    Checkbox,
    Col,
    Modal,
    Row,
    Table,
    TextInput,
    withTableActions,
    withTableSorting,
} from '@gravity-ui/uikit';
import {FC, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch, RootState} from '../../../../../redux/store';
import {RowData, removeUnit} from '../../../../../redux/slices/unitSettingsSlice';

import styles from './UnitSettings.module.scss';
import {FormElement} from '../FormElement';

const MyTable = withTableSorting(withTableActions(Table));

const columns = [
    {id: 'name', name: 'Имя поставщика', meta: {defaultSortOrder: 'desc', sort: true}},
    {id: 'time', name: 'Заказ до', meta: {defaultSortOrder: 'desc', sort: true}},
    {id: 'Регулярность', meta: {defaultSortOrder: 'desc', sort: true}},
    {id: 'Вид поставок', meta: {defaultSortOrder: 'desc', sort: true}},
    {id: 'График поставок', meta: {defaultSortOrder: 'desc', sort: true}},
];

export const UnitSettings: FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const data = useSelector((state: RootState) => state.unitSettings.initialData);
    const [open, setOpen] = useState(false);
    const [rowIndex, setRowIndex] = useState<number | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [isDaily, setIsDaily] = useState<boolean>(false);
    const [isWeekly, setIsWeekly] = useState<boolean>(false);
    const [isMonthly, setIsMonthly] = useState<boolean>(false);

    const handleEditRow = (index: number) => {
        setRowIndex(index);
        setOpen(true);
    };

    const handleCloseModal = () => {
        setOpen(false);
        setRowIndex(null);
    };

    const handleDailyChange = () => setIsDaily(!isDaily);
    const handleWeeklyChange = () => setIsWeekly(!isWeekly);
    const handleMonthlyChange = () => setIsMonthly(!isMonthly);

    const getRowActions = (_row: RowData, index: number) => {
        return [
            {
                text: 'Изменить',
                handler: () => handleEditRow(index),
            },
            {
                text: 'Удалить',
                handler: () => dispatch(removeUnit(index)),
                theme: 'danger',
            },
        ];
    };
    const styleRow = {
        padding: '10px 0',
    };
    // Функция фильтрации данных
    const filterData = (query: string) => {
        return data.filter((item) => item.name.toLowerCase().includes(query.toLowerCase()));
    };
    const style = {
        minHeight: '400px',
        margin: '20px 0px',
        padding: '20px',
    };
    const filteredData = filterData(searchQuery);
    // когда успешно сохраняем имзенения, карточка меняет свою тему на theme="success"

    return (
        <>
            <Row style={styleRow} space="2">
                <Col s="12" m="7" l="7">
                    <Card style={style}>
                        <Row style={styleRow} space="3">
                            <Col s="5" m="4" l="4">
                                <TextInput
                                    size="xl"
                                    className={styles.search}
                                    hasClear
                                    placeholder="Поиск по имени"
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </Col>
                            <Col s="1" m="2" l="4" />
                            <Col s="6" m="6" l="4">
                                <Button
                                    className={styles.addUnitButton}
                                    width="max"
                                    view="outlined-action"
                                    size="xl"
                                    onClick={() => setOpen(true)}
                                >
                                    Добавить поставщика
                                </Button>
                            </Col>
                            <Col s="12" m="12" l="12">
                                <MyTable
                                    data={filteredData} // Передаем отфильтрованные данные
                                    columns={columns}
                                    rowActionsSize="xl"
                                    //@ts-ignore
                                    getRowActions={getRowActions}
                                />
                                {open && (
                                    <Modal open={open} onClose={handleCloseModal}>
                                        <FormElement
                                            rowIndex={rowIndex}
                                            onClose={handleCloseModal}
                                            suppliers={[]}
                                            deliveryTypes={[]}
                                        />
                                    </Modal>
                                )}
                            </Col>
                        </Row>
                    </Card>
                </Col>
                <Col s="12" m="5" l="5">
                    <Card style={style} theme="normal">
                        <Row style={styleRow} space="2">
                            <Col s="12" m="12" l="12">
                                <div>Какие ревизии проводятся в пиццерии: </div>
                            </Col>
                            <Col s="12" m="12" l="12">
                                <Checkbox
                                    // className={styles.radioButtons}
                                    value="daily"
                                    content="Ежедневные"
                                    size="l"
                                    checked={isDaily}
                                    onChange={handleDailyChange}
                                />
                            </Col>

                            <Col s="12" m="12" l="12">
                                <Checkbox
                                    // className={styles.radioButtons}
                                    value="weekly"
                                    content="Еженедельные"
                                    size="l"
                                    checked={isWeekly}
                                    onChange={handleWeeklyChange}
                                />
                            </Col>
                            <Col s="12" m="12" l="12">
                                <Checkbox
                                    // className={styles.radioButtons}
                                    value="monthly"
                                    content="Ежемесячные"
                                    size="l"
                                    checked={isMonthly}
                                    onChange={handleMonthlyChange}
                                />
                            </Col>
                        </Row>
                        <Row style={styleRow} space="2">
                            <Col s="12" m="10" l="8">
                                <TextInput
                                    size="l"
                                    className={styles.tel}
                                    label="Контакт пиццерии:"
                                    hasClear
                                    placeholder="(+7) 921 123 32 52"
                                    type="text"
                                />
                            </Col>
                        </Row>
                        <Row style={styleRow} space="2">
                            <Col s="6" m="6" l="4">
                                <Button
                                    className={styles.saveButton}
                                    width="max"
                                    view="outlined-success"
                                    size="xl"
                                    // onClick={() => setOpen(true)}
                                >
                                    Сохранить
                                </Button>
                            </Col>
                        </Row>
                    </Card>
                </Col>
            </Row>
        </>
    );
};
