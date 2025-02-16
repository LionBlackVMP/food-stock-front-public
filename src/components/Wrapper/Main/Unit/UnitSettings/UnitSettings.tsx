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
  IncomeSchedule,
  Supplier,
  clearFetchStatus,
  clearSupplier,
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
const days = [
  {
    id: 0,
    day: "Пн",
  },
  { id: 1, day: "Вт" },
  { id: 2, day: "Ср" },
  { id: 3, day: "Чт" },
  { id: 4, day: "Пт" },
  { id: 5, day: "Сб" },
  {
    id: 6,
    day: "Вс",
  },
];

const getDay = (row: {
  income_schedule: IncomeSchedule[];
  frequency_income: boolean;
}) => {
  if (row.frequency_income) {
    const res: (string | undefined)[] = [];
    row.income_schedule.forEach((el) => {
      const day = days.find((days) => days.id === el.day_id);
      res.push(day?.day);
    });

    return res.join("/");
  }
  return "";
};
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
        (ненормированный / регулярный)
      </>
    ),
    template: (row: any) => (
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        {row.frequency_income ? "регулярный" : "ненормированный"}
      </div>
    ),
    meta: { defaultSortOrder: "desc", sort: true },
  },
  {
    id: "stock_type",
    name: "Вид поставки",
    meta: { defaultSortOrder: "desc", sort: true },
  },
  {
    id: "day_id",
    name: "Дни поставок",
    template: (row: any) => (
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        {getDay(row)}
      </div>
    ),
    meta: { defaultSortOrder: "desc", sort: true },
  },
];

export const UnitSettings: FC = () => {
  const dispatch = useAppDispatch();
  const { id } = useParams();
  const [cardTheme, setCardTheme] = useState<"normal" | "success" | "danger">(
    "normal",
  );
  const { filteredData, pagination, searchQuery, data, fetchStatus } =
    useSelector((state: RootState) => state.settings);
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
  };

  useEffect(() => {
    if (rowIndex !== null) {
      setOpen(true);
    }
  }, [rowIndex]);

  const handleCloseModal = () => {
    setOpen(false);
    setRowIndex(null);
    dispatch(clearSupplier());
  };

  useEffect(() => {
    if (!["", "loading"].includes(fetchStatus.createSupplier)) {
      if (fetchStatus.createSupplier === "success") setCardTheme("success");
      if (fetchStatus.createSupplier === "error") setCardTheme("danger");

      setTimeout(() => {
        setCardTheme("normal");
      }, 3000);

      dispatch(clearFetchStatus());
    }
  }, [fetchStatus.createSupplier]);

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
              <Card className="cardContainer" theme={cardTheme}>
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
