import React, {useState} from 'react';
import {Button, Col, Row, Select, Table, withTableSelection} from '@gravity-ui/uikit';
import styles from './FormSchedule.module.scss';
const MyTable = withTableSelection(Table);

interface FormScheduleProps {
    onClose: () => void;
}

const hourOptions = Array.from({length: 24}, (_, index) => {
    const hour = String(index).padStart(2, '0'); // Форматируем часы в формате 02:00, 03:00 и т. д.
    return {value: `${hour}:00`, content: `${hour}:00`};
});

const data = [
    {id: '1', day: 'Понедельник', timePeriod: '', selected: false},
    {id: '2', day: 'Вторник', timePeriod: '', selected: false},
    {id: '3', day: 'Среда', timePeriod: '', selected: false},
    {id: '4', day: 'Четверг', timePeriod: '', selected: false},
    {id: '5', day: 'Пятница', timePeriod: '', selected: false},
    {id: '6', day: 'Суббота', timePeriod: '', selected: false},
    {id: '7', day: 'Воскресенье', timePeriod: '', selected: false},
];

const styleRow = {
    padding: '10px 0',
};

const columns = [
    {id: 'day', name: 'День недели'},
    {
        id: 'timePeriod',
        name: 'Временной период',
        template: () => (
            <div style={{display: 'flex', alignItems: 'center'}}>
                <Select width={100} options={hourOptions} />
                <Select width={100} options={hourOptions} />
            </div>
        ),
    },
];

export const FormSchedule: React.FC<FormScheduleProps> = ({onClose}) => {
    const [scheduleData, setScheduleData] = useState(data);
    const [selectedIds, setSelectedIds] = useState<string[]>([]); // Теперь строки

    const handleSave = () => {
        const selectedRows = scheduleData.filter((row) => selectedIds.includes(row.id));
        console.log('Выбранные ряды:', selectedRows);
    };

    return (
        <div className={styles.select}>
            <Row style={styleRow} space="2">
                <Col s="12" m="12" l="12" className={styles.select}>
                    <div className={[styles.content, styles.header].join(' ')}>
                        Настройка расписания
                    </div>
                </Col>
                <Col s="12" m="12" l="12" className={styles.select}>
                    <MyTable
                        width="max"
                        className={styles.content}
                        data={scheduleData}
                        columns={columns}
                        getRowId="id"
                        selectedIds={selectedIds} // Передача строковых идентификаторов
                        onSelectionChange={(ids: string[]) => {
                            setSelectedIds(ids); // Обновление выбранных ID
                            setScheduleData((prev) =>
                                prev.map((row) => ({
                                    ...row,
                                    selected: ids.includes(row.id),
                                })),
                            );
                        }}
                    />
                </Col>
                <Col s="12" m="12" l="12" className={styles.select}>
                    <div className={styles.buttons}>
                        <div>
                            <Button onClick={handleSave} view="outlined-success" size="xl">
                                Сохранить
                            </Button>
                        </div>
                        <div>
                            <Button onClick={onClose} view="outlined-danger" size="xl">
                                Закрыть
                            </Button>
                        </div>
                    </div>
                </Col>
            </Row>
        </div>
    );
};
