import {
  Button,
  Card,
  Checkbox,
  Col,
  Modal,
  Pagination,
  Row,
  Table,
  TextInput,
  withTableActions,
  withTableSorting,
} from "@gravity-ui/uikit";
import { FC, useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../../../../redux/store";

import styles from "./UnitSettings.module.scss";
import { FormElement } from "../FormElement";
import {
  Supplier,
  deleteSuplierRow,
  fetchSetings,
  setContactPhone,
  setIsDaily,
  setIsMonthly,
  setIsWeekly,
  setPagination,
  setSearchQuery,
  updatedSettings,
} from "@/redux/slices/unitSettingsSlice";
import { useParams } from "react-router-dom";
import { formatTimeToDaysAndHours, useAppDispatch } from "@/hooks/hooks";

const MyTable = withTableSorting(withTableActions(Table));

const columns = [
  {
    id: "name",
    name: "Имя поставщика",
    meta: { defaultSortOrder: "desc", sort: true },
  },
  {
    id: "seconds_before_order",
    name: "Время до заказа поставки",
    template: (item: any) =>
      formatTimeToDaysAndHours(item.seconds_before_order),
  },
  {
    id: "frequency_income",
    name: () => (
      <>
        График поставок
        <br />
        (регулярный / ненормированный)
      </>
    ),
    meta: { defaultSortOrder: "desc", sort: true },
  },
  {
    id: "stock_name",
    name: "Вид поставки",
    meta: { defaultSortOrder: "desc", sort: true },
  },
  {
    id: "day_id",
    name: "Дни поставок",
    meta: { defaultSortOrder: "desc", sort: true },
  },
];

export const UnitSettings: FC = () => {
  const dispatch = useAppDispatch();
  const { id } = useParams();
  const { filteredData, pagination, searchQuery, data } = useSelector(
    (state: RootState) => state.settings,
  );
  const [open, setOpen] = useState(false);
  const [rowIndex, setRowIndex] = useState<number | null>(null);
  const isDaily = data.revision_frequency[0];
  const isWeekly = data.revision_frequency[1];
  const isMonthly = data.revision_frequency[2];
  const phone = data.contact_phone
    ? data.contact_phone.startsWith("+")
      ? data.contact_phone
      : "+" + data.contact_phone
    : "";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setContactPhone(e.target.value));
  };

  useEffect(() => {
    if (id) dispatch(fetchSetings(id));
  }, [dispatch, id]);

  const handleSearchChange = (value: string) => {
    dispatch(setSearchQuery(value));
  };

  const handlePageChange = (page: number) => {
    dispatch(setPagination({ ...pagination, page }));
  };

  const paginatedData = useMemo(() => {
    const { page, pageSize } = pagination;
    const startIndex = (page - 1) * pageSize;

    return filteredData.slice(startIndex, startIndex + pageSize);
  }, [filteredData, pagination]);

  const handleEditRow = (index: number) => {
    setRowIndex(index);
    setOpen(true);
  };

  const handleCloseModal = () => {
    setOpen(false);
    setRowIndex(null);
  };

  const deleteRow = (row: Supplier) => {
    if (id) dispatch(deleteSuplierRow({ unitId: id, id: row.id as number }));
  };
  const handleDailyChange = () => dispatch(setIsDaily(!isDaily));
  const handleWeeklyChange = () => dispatch(setIsWeekly(!isWeekly));
  const handleMonthlyChange = () => dispatch(setIsMonthly(!isMonthly));

  const getRowActions = (row: Supplier, index: number) => {
    return [
      {
        text: "Изменить",
        handler: () => handleEditRow(index),
      },
      {
        text: "Удалить",
        handler: () => deleteRow(row),
        theme: "danger",
      },
    ];
  };

  const handleSubmit = () => {
    dispatch(updatedSettings({ unitId: id as string }));
  };

  // когда успешно сохраняем имзенения, карточка меняет свою тему на theme="success"
  const checkboxes = [
    {
      value: "daily",
      content: "Ежедневные",
      checked: isDaily,
      onChange: handleDailyChange,
    },
    {
      value: "weekly",
      content: "Еженедельные",
      checked: isWeekly,
      onChange: handleWeeklyChange,
    },
    {
      value: "monthly",
      content: "Ежемесячные",
      checked: isMonthly,
      onChange: handleMonthlyChange,
    },
  ];

  return (
    <>
      <Row space="2">
        <Col />
        <Col s="12">
          <Row space="2">
            <Col s="12" l="12" xl="8" xxxl="9">
              <Card className="cardContainer">
                <div>
                  <h2 style={{ textAlign: "center" }}>
                    Настройки подразделения
                  </h2>
                  <Row
                    space="2"
                    style={{
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "10px 0",
                    }}
                  >
                    <Col s="6" m="6" l="6">
                      <TextInput
                        className={styles.search}
                        size="xl"
                        hasClear
                        placeholder="Поиск по имени"
                        type="text"
                        value={searchQuery}
                        onChange={(e) => handleSearchChange(e.target.value)}
                      />
                    </Col>
                    <Col
                      s="6"
                      m="4"
                      l="4"
                      xxl="3"
                      style={{ textAlign: "right" }}
                    >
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
                  </Row>

                  <MyTable
                    data={paginatedData}
                    columns={columns}
                    rowActionsSize="xl"
                    // @ts-ignore
                    getRowActions={getRowActions}
                    width="max"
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
                </div>
                <div>
                  <Row
                    space="2"
                    style={{ marginTop: "auto", alignItems: "center" }}
                  >
                    <Col s="12" m="6">
                      <Pagination
                        page={pagination.page}
                        pageSize={pagination.pageSize}
                        total={filteredData.length}
                        onUpdate={handlePageChange}
                      />
                    </Col>
                    <Col s="12" m="6" style={{ textAlign: "right" }}>
                      <Button
                        className={styles.addUnitButton}
                        width="max"
                        view="outlined-action"
                        size="xl"
                      >
                        Some button
                      </Button>
                    </Col>
                  </Row>
                </div>
              </Card>
              <Col />
            </Col>
            <Col s="12" l="12" xl="4" xxxl="3">
              <Card className="cardContainer" theme="normal">
                <Row space="2">
                  <Col s="12" m="12" l="12">
                    <div>Какие ревизии проводятся в пиццерии: </div>
                  </Col>
                  {checkboxes.map(({ value, content, checked, onChange }) => (
                    <Col s="12" m="12" l="12" key={value}>
                      <Checkbox
                        value={value}
                        content={content}
                        size="l"
                        checked={checked}
                        onChange={onChange}
                      />
                    </Col>
                  ))}
                </Row>
                <Row space="2">
                  <Col s="12" m="10" l="8">
                    <TextInput
                      size="l"
                      className={styles.tel}
                      label="Контакт пиццерии:"
                      hasClear
                      placeholder="(+7) 921 123 32 52"
                      type="text"
                      value={phone}
                      onChange={handleChange}
                    />
                  </Col>
                </Row>
                <Row space="2">
                  <Col s="6" m="6" l="4">
                    <Button
                      className={styles.saveButton}
                      width="max"
                      view="outlined-success"
                      size="xl"
                      onClick={() => handleSubmit()}
                    >
                      Сохранить
                    </Button>
                  </Col>
                </Row>
              </Card>
            </Col>
          </Row>
        </Col>
        <Col />
      </Row>
    </>
  );
};
