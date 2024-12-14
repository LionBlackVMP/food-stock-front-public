import {FC, Fragment, useState} from 'react';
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

export const FormElement: FC<FormProps> = ({onClose}) => {
    // const dispatch = useDispatch<AppDispatch>();
    const {availableSuppliers} = useSelector((state: RootState) => state.settings);
    console.log(availableSuppliers);

    const currentRow = null;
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
        setIsRegular(true);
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
                        defaultValue={[currentRow || '']}
                        filterable={true}
                        options={availableSuppliers.suppliers.map((supplier) => ({
                            value: supplier.id,
                            content: supplier.name,
                        }))}
                        size="xl"
                        width="max"
                        label="Поставщик"
                        id="supplier"
                        renderPopup={({renderList, renderFilter}) => (
                            <Fragment>
                                {renderFilter()}
                                <div style={{maxHeight: '250px', overflowY: 'auto'}}>
                                    {renderList()}
                                </div>
                            </Fragment>
                        )}
                    />
                </Col>
                <Col s="12" m="12" l="12" className={styles.select}>
                    <Select
                        defaultValue={[currentRow || '']}
                        filterable={true}
                        options={availableSuppliers.stocks.map((supplier) => ({
                            value: supplier.id.toString(),
                            content: supplier.name,
                        }))}
                        size="xl"
                        width="max"
                        label="Вид поставки"
                        id="deliveryType"
                        renderPopup={({renderList, renderFilter}) => (
                            <Fragment>
                                {renderFilter()}
                                <div style={{maxHeight: '250px', overflowY: 'auto'}}>
                                    {renderList()}
                                </div>
                            </Fragment>
                        )}
                    />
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
                        <label>График поставки </label>
                        <Radio
                            value="option 1"
                            content="Ненормированный"
                            size="l"
                            checked={isRegular}
                            onChange={() => setIsRegular(true)}
                        />
                        <Radio
                            value="option 1"
                            content="Регулярный"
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
            </Row>
        </div>
    );
};
