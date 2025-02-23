import {
  Button,
  Card,
  Checkbox,
  Col,
  Modal,
  Pagination,
  Row,
  Table,
  TableSortState,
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
  setSortedData,
  setfilteredData,
  updatedSettings,
} from "@/redux/slices/unitSettingsSlice";
import { useNavigate, useParams } from "react-router-dom";
import { resizeChanged, useAppDispatch } from "@/hooks/hooks";
import { Instruction } from "../Instruction";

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

const formatTimeToDaysAndHours = (seconds: number): string => {
  const secondsInHour = 3600;
  const secondsInDay = 86400;

  const days = Math.floor(seconds / secondsInDay);
  const hours = Math.floor((seconds % secondsInDay) / secondsInHour);

  const daysText = getCorrectTextUnitSettings(days, "день", "дня", "дней");
  const hoursText = getCorrectTextUnitSettings(hours, "час", "часа", "часов");

  return getRemainingTimeText(days, hours, daysText, hoursText);
};

const getRemainingTimeText = (
  days: number,
  hours: number,
  daysText: string,
  hoursText: string,
): string => {
  const hoursShortText = hoursText.split(" ");
  hoursShortText.splice(0, 1).join();

  if (days > 0 && hours > 0) {
    return ` ${daysText} и ${hoursShortText.join(" ")}`;
  } else if (days > 0) {
    return ` ${daysText}`;
  } else if (hours > 0) {
    return ` ${hoursText}`;
  } else {
    return "Заказать сегодня";
  }
};

const getCorrectTextUnitSettings = (
  value: number,
  one: string,
  few: string,
  many: string,
): string => {
  const lastDigit = value % 10;
  const isTeen = Math.floor((value % 100) / 10) === 1;

  if (value === 0) return "";
  if (!isTeen) {
    if (lastDigit === 1) return `Заказать за ${value} ${one}`;
    if (lastDigit >= 2 && lastDigit <= 4) return `Заказать за ${value} ${few}`;
  }
  return `Заказать за ${value} ${many}`;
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
  const navigate = useNavigate();
  const { id } = useParams();

  const [cardTheme, setCardTheme] = useState<{
    suppliers: "normal" | "success" | "danger";
    unitSettings: "normal" | "success" | "danger";
  }>({
    suppliers: "normal",
    unitSettings: "normal",
  });

  const { filteredData, pagination, searchQuery, data, fetchStatus } =
    useSelector((state: RootState) => state.settings);
  const [open, setOpen] = useState(false);
  const [openInstruction, setOpenInstruction] = useState(false);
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

  useEffect(() => {
    const cleanup = resizeChanged(
      pagination,
      filteredData,
      setPagination,
      dispatch,
    );
    return cleanup;
  }, [pagination, filteredData, setPagination, dispatch]);

  const paginatedData = useMemo(() => {
    const startIndex = (pagination.page - 1) * pagination.pageSize;

    return filteredData.slice(startIndex, startIndex + pagination.pageSize);
  }, [filteredData, pagination.page, pagination.pageSize]);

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

  const checkFetchStatus = (fetchStatus: string, fetchType: string) => {
    if (!["", "loading"].includes(fetchStatus)) {
      // Если fetchStatus - успех
      if (fetchStatus === "success")
        setCardTheme((prev) => ({ ...prev, [fetchType]: "success" }));
      // Если fetchStatus - ошибка
      if (fetchStatus === "error")
        setCardTheme((prev) => ({ ...prev, [fetchType]: "danger" }));

      setTimeout(() => {
        setCardTheme((prev) => ({ ...prev, [fetchType]: "normal" }));
      }, 3000);

      dispatch(clearFetchStatus(fetchType));
    }
  };

  useEffect(() => {
    checkFetchStatus(fetchStatus.unitSettings, "unitSettings");
  }, [fetchStatus.unitSettings]);

  useEffect(() => {
    checkFetchStatus(fetchStatus.suppliers, "suppliers");
  }, [fetchStatus.suppliers]);

  const deleteRow = (row: Supplier) => {
    if (id) dispatch(deleteSuplierRow({ unitId: id, id: row.id as number }));
  };
  const handleDailyChange = () => dispatch(setIsDaily(!isDaily));
  const handleWeeklyChange = () => dispatch(setIsWeekly(!isWeekly));
  const handleMonthlyChange = () => dispatch(setIsMonthly(!isMonthly));

  const getRowActions = (row: Supplier) => {
    return [
      {
        text: "Изменить",
        handler: () => handleEditRow(row.id as number),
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

  const sortValues = (state: TableSortState) => {
    if (state.length === 0) {
      dispatch(setfilteredData(data.suppliers));

      return searchQuery && handleSearchChange(searchQuery);
    }

    const { order, column }: { order: "asc" | "desc"; column: string } =
      state[0];

    dispatch(setSortedData({ order, column }));
  };

  return (
    <>
      <Row space="2">
        <Col />
        <Col s="12">
          <Row space="2">
            <Col s="12" xxxl="9">
              <Card className="cardContainer" theme={cardTheme.suppliers}>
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
                    <Col />
                    <Col s="6" style={{ textAlign: "right" }}>
                      <Button
                        className={styles.addUnitButton}
                        width="max"
                        view="outlined-action"
                        size="xl"
                        onClick={() => navigate(`/unit/${id}`)}
                      >
                        Вернуться обратно
                      </Button>
                    </Col>
                  </Row>
                  <Row
                    space="2"
                    style={{
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "10px 0",
                    }}
                  >
                    <Col s="6" m="6" l="3">
                      <TextInput
                        // className={styles.search}
                        size="xl"
                        hasClear
                        placeholder="Поиск по имени"
                        type="text"
                        value={searchQuery}
                        onChange={(e) => handleSearchChange(e.target.value)}
                      />
                    </Col>
                    <Col>
                      <Button
                        width="max"
                        view="outlined-info"
                        size="xl"
                        onClick={() => setOpenInstruction(true)}
                      >
                        Инструкция
                      </Button>
                    </Col>
                    {openInstruction && (
                      <Modal
                        open={openInstruction}
                        onClose={() => setOpenInstruction(false)}
                      >
                        <Instruction
                          onClose={() => setOpenInstruction(false)}
                        />
                      </Modal>
                    )}
                    <Col s="6" style={{ textAlign: "right" }}>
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
                    onSortStateChange={sortValues}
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
                  </Row>
                </div>
              </Card>
              <Col />
            </Col>
            <Col s="12" xxxl="3">
              <Card
                className={styles.cardSettings}
                theme={cardTheme.unitSettings}
              >
                <Row space="2" className={styles.elements}>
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
                <Row space="2" className={styles.elements}>
                  <Col m="12" l="5" xxl="4" xxxl="12">
                    <TextInput
                      size="l"
                      label="Контакт пиццерии:"
                      hasClear
                      placeholder="(+7) 921 123 32 52"
                      type="text"
                      value={phone}
                      onChange={handleChange}
                    />
                  </Col>
                </Row>
                <Row space="2" className={styles.elements}>
                  <Col />
                  <Col m="12" l="3" xxxl="12">
                    <Button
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
