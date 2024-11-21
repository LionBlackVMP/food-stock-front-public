import {FC, useEffect, useState} from 'react';
import {Button, Radio, Select, TextInput} from '@gravity-ui/uikit';
import styles from './FormElement.module.scss';

interface FormProps {
    item: any; // Здесь может быть тип для элемента данных
    onClose: () => void;
    suppliers: string[]; // Список поставщиков, переданный с API
    deliveryTypes: string[]; // Список типов поставок, переданный с API
}

export const FormElement: FC<FormProps> = ({item, onClose}) => {
    const [selectedSupplier, setSelectedSupplier] = useState<string>('');
    const [selectedDeliveryType, setSelectedDeliveryType] = useState<string>('');
    const [days, setDays] = useState<string>('');
    const [time, setTime] = useState<string>('00:00');
    const [isRegular, setIsRegular] = useState<boolean>(false);

    useEffect(() => {
        if (item) {
            // Инициализация значений, если элемент уже есть
            setSelectedSupplier(item.supplier || '');
            setSelectedDeliveryType(item.deliveryType || '');
            setDays(item.days || 0);
            setTime(item.time || '00:00');
            setIsRegular(item.isRegular || false);
        }
    }, [item]);

    const handleSubmit = () => {
        // Логика отправки формы (например, API запрос или обновление состояния)
        console.log({
            selectedSupplier,
            selectedDeliveryType,
            days,
            time,
            isRegular,
        });
        onClose(); // Закрыть модал
    };
    const handleInputChange = (value: string) => {
        // Регулярное выражение для разрешения только положительных целых чисел
        const validValue = value.replace(/[^0-9]/g, '');
        setDays(validValue);
    };

    <Select
        options={[
            {value: 'val_1', content: 'Value 1'},
            {value: 'val_2', content: 'Value 2'},
            {value: 'val_3', content: 'Value 3'},
            {value: 'val_4', content: 'Value 4'},
        ]}
    />;

    // return <></>;
    return (
        <div className={styles.select}>
            <h3 className={[styles.select, styles.header].join(' ')}>
                Добавление / изменение поставщика
            </h3>
            <div className={styles.select}>
                <Select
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
                >
                    {/* <Select.Option value="val_1">Value 1</Select.Option>
                    <Select.Option value="val_2">Value 2</Select.Option>
                    <Select.Option value="val_3">Value 3</Select.Option>
                    <Select.Option value="val_4">Value 4</Select.Option> */}
                </Select>
            </div>

            <div className={styles.select}>
                <Select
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
            </div>

            <div className={styles.select}>
                <TextInput
                    size="xl"
                    id="days"
                    placeholder="0"
                    label="Ввод количества дней"
                    type="number" // Используем type="text" для полного контроля над вводом
                    value={days}
                    onUpdate={handleInputChange}
                />
            </div>

            <div className={styles.select}>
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
            </div>

            <div className={styles.select}>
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
                        onChange={() => setIsRegular(false)}
                    />
                </div>
            </div>

            <div className={[styles.select, styles.buttons].join(' ')}>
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
        </div>
    );
};
