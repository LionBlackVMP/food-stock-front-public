import {FC, useState} from 'react';
import {Button, Col, Modal, Radio, Row, Select, TextInput} from '@gravity-ui/uikit';
import styles from './FormElement.module.scss';
import {useSelector} from 'react-redux';
import {RootState} from '../../../../../redux/store';
import {FormSchedule} from './FormSchedule';

interface FormProps {
    rowIndex: number | null;
    onClose: () => void;
    suppliers: string[];
    deliveryTypes: string[];
}

export const FormElement: FC<FormProps> = ({rowIndex, onClose}) => {
    // const dispatch = useDispatch<AppDispatch>();
    const data = useSelector((state: RootState) => state.unitSettings.initialData);

    const currentRow = rowIndex !== null ? data[rowIndex] : null;

    const [days, setDays] = useState<string>('');
    const [time, setTime] = useState<string>('00:00');
    const [isRegular, setIsRegular] = useState<boolean>(true);

    const handleSubmit = () => {
        console.log({
            days,
            time,
            isRegular,
        });

        onClose();
    };

    const handleInputChange = (value: string) => {
        const validValue = value.replace(/[^0-9]/g, '');
        setDays(validValue);
    };

    const openScheduleModal = () => {
        setIsRegular(false);
    };

    const closeScheduleModal = () => {
        setIsRegular(true); // Закрываем модал, возвращая к состоянию регулярной поставки
    };

    return (
        <div className={[styles.select, styles.container].join(' ')}>
            <Row space="2">
                <Col s="12" m="12" l="12" className={styles.select}>
                    <h3 className={[styles.select, styles.header].join(' ')}>
                        Добавление / изменение поставщика
                    </h3>
                </Col>
                <Col s="12" m="12" l="12" className={styles.select}>
                    <Select
                        defaultValue={[currentRow?.name || '']}
                        filterable={true}
                        options={[
                            {value: 'val_1', content: 'Value 1'},
                            {value: 'val_2', content: 'Value 2'},
                            {value: 'val_3', content: 'Value 3'},
                            {value: 'val_4', content: 'Value 4'},
                        ]}
                        size="xl"
                        width="max"
                        label="Поставщик"
                        id="supplier"
                    ></Select>
                </Col>
                <Col s="12" m="12" l="12" className={styles.select}>
                    <Select
                        defaultValue={[currentRow?.time || '']}
                        options={[
                            {value: 'val_1', content: 'Value 1'},
                            {value: 'val_2', content: 'Value 2'},
                            {value: 'val_3', content: 'Value 3'},
                            {value: 'val_4', content: 'Value 4'},
                        ]}
                        size="xl"
                        width="max"
                        label="Вид поставки"
                        id="deliveryType"
                    ></Select>
                </Col>
                <Col s="12" m="6" l="6" className={styles.select}>
                    <TextInput
                        size="xl"
                        id="days"
                        placeholder="0"
                        label="Количество дней"
                        type="number"
                        value={days}
                        onUpdate={handleInputChange}
                    />
                </Col>
                <Col s="12" m="6" l="6" className={styles.select}>
                    <TextInput
                        label="Время (HH:MM)"
                        id="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        size="xl"
                        //@ts-ignore
                        type="time"
                        hasClear={true}
                    />
                </Col>
                <Col s="12" m="12" l="12" className={styles.select}>
                    <div className={styles.radioButtons}>
                        <label>Тип поставки </label>
                        <Radio
                            value="option 1"
                            content="Регулярный"
                            size="l"
                            checked={isRegular}
                            onChange={() => setIsRegular(true)}
                        />
                        <Radio
                            value="option 1"
                            content="Постоянный"
                            size="l"
                            checked={!isRegular}
                            onChange={() => openScheduleModal()}
                        />
                    </div>
                </Col>
                <Col s="12" m="12" l="12" className={styles.select}>
                    <div className={styles.buttons}>
                        <div>
                            <Button onClick={handleSubmit} view="outlined-success" size="xl">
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
                {!isRegular && (
                    <Modal open={!isRegular} onClose={closeScheduleModal}>
                        <FormSchedule onClose={closeScheduleModal} />
                    </Modal>
                )}
                {/* <Modal open={!isRegular} onClose={closeScheduleModal}>
                    <FormSchedule open={!isRegular} onClose={closeScheduleModal} />
                    <div className={styles.select}>
                        <Row style={styleRow} space="2">
                            <Col s="12" m="12" l="12" className={styles.select}>
                                <p>Настройка расписания</p>
                            </Col>
                            <Col s="12" m="12" l="12" className={styles.select}></Col>
                            <Col s="12" m="10" l="8" className={styles.select}>
                                <TextInput
                                    size="l"
                                    // className={styles.tel}
                                    label="Контакт пиццерии:"
                                    hasClear
                                    placeholder="(+7) 921 123 32 52"
                                    type="text"
                                />
                            </Col>
                            <Col s="12" m="12" l="12" className={styles.select}>
                                <div className={styles.buttons}>
                                    <div>
                                        <Button
                                            onClick={handleSubmit}
                                            view="outlined-success"
                                            size="xl"
                                        >
                                            Сохранить
                                        </Button>
                                    </div>
                                    <div>
                                        <Button
                                            onClick={closeScheduleModal}
                                            view="outlined-danger"
                                            size="xl"
                                        >
                                            Закрыть
                                        </Button>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </div>
                </Modal> */}
            </Row>
        </div>
    );
};
