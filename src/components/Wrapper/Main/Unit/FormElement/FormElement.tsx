import { FC, Fragment } from "react";
import {
  Button,
  Col,
  Modal,
  Radio,
  Row,
  Select,
  TextInput,
} from "@gravity-ui/uikit";
import styles from "./FormElement.module.scss";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../../../redux/store";
import { FormSchedule } from "./FormSchedule";
import {
  createNewSupplier,
  fetchSetings,
  prepareIncomeSchedule,
  setDays,
  setModalStatus,
  setSchedule,
  setStockType,
  setSuplier,
} from "@/redux/slices/unitSettingsSlice";
import { useParams } from "react-router-dom";

interface FormProps {
  rowIndex: number | null;
  onClose: () => void;
  suppliers: string[];
  deliveryTypes: string[];
}

export const FormElement: FC<FormProps> = ({ onClose }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { availableSuppliers, supplier, modalStatus } = useSelector(
    (state: RootState) => state.settings,
  );
  const { id } = useParams();
  const supplierTime = supplier.supplierTime;
  const frequencyIncome = supplier.frequency_income;
  const currentRow = null;

  const handleSubmit = async () => {
    if (frequencyIncome) dispatch(prepareIncomeSchedule());
    await dispatch(createNewSupplier({ unitId: id as string }));
    dispatch(fetchSetings(id as string));
    onClose();
  };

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
        <Col s="12" m="12" l="12" className={styles.select}>
          <h3 className={[styles.select, styles.header].join(" ")}>
            Добавление / изменение поставщика
          </h3>
        </Col>
        <Col s="12" m="12" l="12" className={styles.select}>
          <Select
            defaultValue={[currentRow || ""]}
            filterable={true}
            options={availableSuppliers.suppliers.map((supplier) => ({
              value: supplier.id,
              content: supplier.name,
            }))}
            size="xl"
            width="max"
            label="Поставщик"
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
        <Col s="12" m="12" l="12" className={styles.select}>
          <Select
            defaultValue={[currentRow || ""]}
            filterable={true}
            options={availableSuppliers.stocks.map((supplier) => ({
              value: supplier.id.toString(),
              content: supplier.name,
            }))}
            size="xl"
            width="max"
            label="Вид поставки"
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
        <Col s="12" m="6" l="6" className={styles.select}>
          <TextInput
            size="xl"
            id="days"
            placeholder="0"
            label="Количество дней"
            type="number"
            value={supplierTime?.days || "0"}
            onUpdate={handleInputChange}
          />
        </Col>

        <Col s="12" m="12" l="12" className={styles.select}>
          <div className={styles.radioButtons}>
            <label>График поставки </label>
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
        {modalStatus && (
          <Modal open={modalStatus} onClose={closeScheduleModal}>
            <FormSchedule onClose={closeScheduleModal} />
          </Modal>
        )}
      </Row>
    </div>
  );
};
