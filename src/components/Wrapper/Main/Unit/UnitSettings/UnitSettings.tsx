import {Modal, Table, withTableActions, withTableSorting} from '@gravity-ui/uikit';
import {FC, useState} from 'react';

import styles from './UnitSettings.module.scss';
import {FormElement} from '../FormElement';

const MyTable = withTableSorting(withTableActions(Table));

const initialData = [{name: 'Hello ghjjdsajsajddsjaa '}, {name: 'World'}, {name: 'AV'}];

const columns = [
    {
        id: 'name',
        name: 'Имя поставщика',
        meta: {defaultSortOrder: 'desc', sort: true}, // сортировка через бек
    },
    {
        id: 'Заказ до',
        meta: {defaultSortOrder: 'desc', sort: true},
    },
    {
        id: 'Регулярность',
        meta: {defaultSortOrder: 'desc', sort: true},
    },
    {
        id: 'Вид поставок',
        meta: {defaultSortOrder: 'desc', sort: true},
    },
    {
        id: 'График поставок',
        meta: {defaultSortOrder: 'desc', sort: true},
    },
];

export const UnitSettings: FC = () => {
    // Локальное состояние для данных
    const [data, setData] = useState(initialData);
    const [open, setOpen] = useState(false); // Состояние для модального окна
    const [currentItem, setCurrentItem] = useState<any>(null); // Состояние для текущего элемента

    // Обработчик редактирования строки
    const handleEditRow = (index: number) => {
        setCurrentItem(data[index]); // Сохраняем текущие данные элемента
        setOpen(true); // Открываем модальное окно
    };

    // Обработчик закрытия модального окна
    const handleCloseModal = () => {
        setOpen(false); // Закрываем модальное окно
        setCurrentItem(null); // Сбрасываем выбранный элемент
    };

    // Конфигурация действий для строки
    const getRowActions = (index: number) => {
        return [
            {
                text: 'Изменить',
                handler: () => handleEditRow(index), // Открытие модального окна
            },
            {
                text: 'Удалить',
                handler: () => {
                    const updatedData = data.filter((_, i) => i !== index);
                    setData(updatedData);
                },
                theme: 'danger',
            },
        ];
    };

    return (
        <div className={styles.table}>
            <MyTable
                data={data}
                columns={columns}
                rowActionsSize="xl"
                //@ts-ignore
                getRowActions={getRowActions}
            />
            {open && (
                <Modal open={open} onClose={handleCloseModal}>
                    <FormElement
                        item={currentItem}
                        onClose={handleCloseModal}
                        suppliers={[]}
                        deliveryTypes={[]}
                    />
                </Modal>
            )}
        </div>
    );
};
