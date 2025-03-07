import { FC, Fragment, useEffect } from "react";
import {
  Button,
  Col,
  Modal,
  Radio,
  Row,
  Select,
  Text as TextG,
  TextInput,
} from "@gravity-ui/uikit";
import styles from "./FormElement.module.scss";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../../../redux/store";
import { FormSchedule } from "./FormSchedule";
import {
  Supplier,
  fetchSetings,
  prepareIncomeSchedule,
  setDays,
  setModalStatus,
  setSchedule,
  setStockType,
  setSuplier,
  updateSupplier,
  upsertSupplier,
} from "@/redux/slices/unitSettingsSlice";
import { useParams } from "react-router-dom";

interface FormProps {
  rowIndex: number | null;
  onClose: () => void;
  suppliers: string[];
  deliveryTypes: string[];
}

export const FormElement: FC<FormProps> = ({ onClose, rowIndex }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { availableSuppliers, supplier, modalStatus, data } = useSelector(
    (state: RootState) => state.settings,
  );
  const { id } = useParams();
  const supplierTime = supplier.supplierTime;
  const frequencyIncome = supplier.frequency_income;

  const handleSubmit = async () => {
    if (frequencyIncome) dispatch(prepareIncomeSchedule());
    await dispatch(upsertSupplier({ unitId: id as string }));
    dispatch(fetchSetings(id as string));
    onClose();
  };

  useEffect(() => {
    if (rowIndex !== null) {
      const editedSupplier = data.suppliers.find(
        (el) => el.id === rowIndex,
      ) as Supplier;
      const supplierData = JSON.parse(JSON.stringify(supplier));

      const daysInSeconds = editedSupplier.days_before_order || 0;
      const days = Math.floor(daysInSeconds / 86400);

      // Заменяем значения, не меняя названия ключей
      supplierData.frequency_income = editedSupplier.frequency_income;
      supplierData.supplierTime.days = String(days);
      supplierData.stock_type = editedSupplier.stock_type_id;
      supplierData.id = editedSupplier.id;
      supplierData.supplier_id = editedSupplier.supplier_id;

      // Преобразуем income_schedule, чтобы сохранить структуру supplierData
      if (editedSupplier.income_schedule) {
        supplierData.income_schedule = editedSupplier.income_schedule.map(
          (item: {
            day_id: any;
            start_time: string | any[];
            end_time: string | any[];
          }) => ({
            id: String(item.day_id), // Преобразуем id в строку
            start_time: item.start_time.slice(0, 5), // Оставляем только часы и минуты
            end_time: item.end_time.slice(0, 5), // Оставляем только часы и минуты
          }),
        );
      }

      dispatch(updateSupplier(supplierData));
    }
  }, []);

  const handleInputChange = (value: string) => {
    const validValue = value.replace(/[^0-9]/g, "");

    dispatch(setDays(validValue));
  };

  const openScheduleModal = () => {
    dispatch(setModalStatus(true));
  };

  const closeScheduleModal = () => {
    dispatch(setModalStatus(false));
  };

  return (
    <div className={[styles.select, styles.container].join(" ")}>
      <Row space="2">
        <Col s="12" className={styles.select}>
          <h3>Добавление / изменение поставщика</h3>
          <TextG color="secondary">
            Здесь вы можете редактировать график поставщика, чтобы лучше
            контролировать его своевременный заказ и приемку
          </TextG>
        </Col>
        <Col s="4" className={styles.text}>
          <TextG>Выберите поставщикa</TextG>
        </Col>
        <Col s="8" className={styles.select}>
          <Select
            value={[supplier.supplier_id]}
            filterable={true}
            options={availableSuppliers.suppliers.map(
              (supplier: { id: any; name: any }) => ({
                value: supplier.id,
                content: supplier.name,
              }),
            )}
            size="xl"
            width="max"
            id="supplier"
            renderPopup={({ renderList, renderFilter }) => (
              <Fragment>
                {renderFilter()}
                <div style={{ maxHeight: "250px", overflowY: "auto" }}>
                  {renderList()}
                </div>
              </Fragment>
            )}
            onUpdate={(el) => dispatch(setSuplier(el[0]))}
          />
        </Col>
        <Col s="4" className={styles.text}>
          <TextG>Что поставляет:</TextG>
        </Col>
        <Col s="8" className={styles.select}>
          <Select
            value={[
              String(supplier.stock_type !== null ? supplier.stock_type : ""),
            ]}
            filterable={true}
            options={availableSuppliers.stocks.map(
              (supplier: { id: { toString: () => any }; name: any }) => ({
                value: supplier.id.toString(),
                content: supplier.name,
              }),
            )}
            size="xl"
            width="max"
            id="deliveryType"
            renderPopup={({ renderList, renderFilter }) => (
              <Fragment>
                {renderFilter()}
                <div style={{ maxHeight: "250px", overflowY: "auto" }}>
                  {renderList()}
                </div>
              </Fragment>
            )}
            onUpdate={(el) => dispatch(setStockType(+el[0]))}
          />
        </Col>
        <Col s="4">
          <TextG>За сколько дней нужно заказать поставку</TextG>
        </Col>
        <Col s="8" className={styles.select}>
          <TextInput
            size="xl"
            id="days"
            placeholder="1"
            type="number"
            value={supplierTime?.days !== "0" ? supplierTime?.days : "1"}
            onUpdate={handleInputChange}
          />
        </Col>
        <Col s="12" className={styles.select}>
          <div className={styles.radioButtons}>
            <label>График поставки</label>

            <Radio
              value="option 1"
              content="Ненормированный"
              size="l"
              checked={!frequencyIncome}
              onChange={() => dispatch(setSchedule(false))}
            />
            <Radio
              value="option 1"
              content="Регулярный"
              size="l"
              checked={frequencyIncome}
              onChange={() => openScheduleModal()}
            />
          </div>
        </Col>
        <Col s="12">
          <TextG color="info">Справка</TextG>
          <Col>
            <TextG>
              <TextG color="info">Ненормированный</TextG> - тот поставщик,
              который заказывается постоянно, но не систематически.
            </TextG>
          </Col>
          <Col>
            <TextG>
              <TextG color="info">Регулярный</TextG> - тот поставщик, который
              заказывается согласно графику поставок (систематически)
            </TextG>
          </Col>
        </Col>
        <Col s="12" className={styles.select}>
          <div className={styles.buttons}>
            <div>
              <Button onClick={handleSubmit} view="outlined-success" size="l">
                Сохранить
              </Button>
            </div>
            <div>
              <Button onClick={onClose} view="outlined-danger" size="l">
                Закрыть
              </Button>
            </div>
          </div>
        </Col>
        {modalStatus && (
          <Modal open={modalStatus} onClose={closeScheduleModal}>
            <FormSchedule onClose={closeScheduleModal} />
          </Modal>
        )}
      </Row>
    </div>
  );
};
