import {
  Button,
  Card,
  Col,
  Modal,
  Pagination,
  Row,
  Table,
  TableSortState,
  Text as TextG,
  withTableSorting,
} from "@gravity-ui/uikit";
import { FC, useEffect, useMemo, useState } from "react";
//import { useNavigate, useParams } from "react-router-dom";
import { useParams } from "react-router-dom";
import { RootState } from "@/redux/store";
import { useSelector } from "react-redux";
import {
  removeSecondsFromDate,
  resizeChanged,
  useAppDispatch,
} from "@/hooks/hooks";

import {
  fetchRevisions,
  setDateRange,
  setPagination,
  setSortedData,
  setfilteredData,
} from "@/redux/slices/commonTables/revisionsSlice";
import { RangeCalendar } from "@gravity-ui/date-components";
import moment from "moment";

const MyTable = withTableSorting(Table);

export const Revisions: FC = () => {
  //const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { id } = useParams();
  const { filteredData, pagination, dateRange, data, lastUpdate } = useSelector(
    (state: RootState) => state.revisions,
  );
  const [calendarVisible, setCalendarVisible] = useState(false);
  useEffect(() => {
    if (id) dispatch(fetchRevisions(id));
  }, [dispatch, id]);

  const handleSearchChange = (value: any) => {
    if (value && value.start && value.end) {
      const startTimestamp = value.start._timestamp;
      const endTimestamp = value.end._timestamp;

      dispatch(
        setDateRange({
          start: { _timestamp: startTimestamp },
          end: { _timestamp: endTimestamp },
        }),
      );
    }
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
    const { page, pageSize } = pagination;
    const startIndex = (page - 1) * pageSize;

    return filteredData.slice(startIndex, startIndex + pageSize);
  }, [filteredData, pagination]);

  const sortValues = (state: TableSortState) => {
    if (state.length === 0) {
      dispatch(setfilteredData(data));
      return handleSearchChange(dateRange);
    }

    const { order, column }: { order: "asc" | "desc"; column: string } =
      state[0];

    dispatch(setSortedData({ order, column }));
  };

  const translatePeriod = (period: string): string => {
    if (period === "Day") return "День";
    if (period === "Week") return "Неделя";
    if (period === "Month") return "Месяц";
    return period;
  };

  const getColoredDate = (
    row: {
      type_of_periodicity: string;
      end_date: string;
      change_date: string;
    },
    name: string,
  ) => {
    const period = row.type_of_periodicity;
    const endDate = removeSecondsFromDate(row.end_date); // Дата без секунд
    const changeDate = removeSecondsFromDate(row.change_date); // Дата без секунд
    const query = name === "end_date" ? endDate : changeDate;
    const endDateObj = moment(endDate, "DD-MM-YYYY HH:mm"); // Указываем формат даты
    const changeDateObj = moment(changeDate, "DD-MM-YYYY HH:mm");
    const diffInHours = Math.abs(endDateObj.diff(changeDateObj, "hours", true));
    const isYellow =
      ["Week", "Month"].includes(period) &&
      (diffInHours > 3 || endDateObj.isSame(changeDateObj));

    return (
      <span style={{ color: isYellow ? "#FFC56C" : "inherit" }}>{query}</span>
    );
  };

  const columns = useMemo(() => {
    return [
      {
        id: "end_date",
        name: "Дата и время завершения ревизии",
        template: (row: any) => {
          return getColoredDate(row, "end_date");
        },
      },
      {
        id: "change_date",
        name: "Дата изменения ревизии",
        template: (row: any) => {
          return getColoredDate(row, "change_date");
        },
      },

      {
        id: "type_of_periodicity",
        name: "Период ревизии",
        template: (row: any) => translatePeriod(row.type_of_periodicity),
      },
      { id: "id", name: "id ревизии" },
    ];
  }, [filteredData]);

  return (
    <>
      <Row space="2">
        <Col />
        <Col l="12" xl="11" xxl="10" xxxl="7">
          <Card className="cardContainer">
            <div>
              <h2 style={{ textAlign: "left" }}>Последние ревизии</h2>
              <Row
                space="2"
                style={{ alignItems: "right", justifyContent: "space-between" }}
              >
                <Col s="12" m="6">
                  <TextG color="secondary">
                    <TextG color="warning">Желтым</TextG> - отмечены те ревизии,
                    где дата редактирования ревизии слишком сильно отличается от
                    даты завершения ревизии или не редактировалось вовсе.
                  </TextG>
                </Col>
              </Row>
              <Row
                space="2"
                style={{
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "20px 0",
                }}
              >
                <Col s="6" m="4" xxl="3">
                  <Button
                    width="max"
                    view="outlined-action"
                    size="l"
                    onClick={() => setCalendarVisible(true)} // Открытие модального окна
                  >
                    Выбрать период
                  </Button>
                </Col>

                <Col
                  s="6"
                  m="8"
                  xxl="9"
                  style={{ textAlign: "right", opacity: 0.5 }}
                >
                  Данные обновлены: {lastUpdate}
                </Col>
              </Row>

              <MyTable
                data={paginatedData}
                columns={columns}
                width="max"
                onSortStateChange={sortValues}
              />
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
                  {/* <Card
                                        theme="info"
                                        size="l"
                                        style={{
                                            width: '200px',
                                            height: 'auto',
                                            padding: '10px',
                                            marginLeft: 'auto',
                                            display: 'flex',
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            textAlign: 'center',
                                        }}
                                    >
                                        {filteredData[0]?.currency &&
                                            getFormattedCurrency(
                                                summ ?? 0,
                                                filteredData[0].currency,
                                            )}
                                    </Card> */}
                </Col>
              </Row>
            </div>
          </Card>
          <Col />
        </Col>
        <Col />
        <Modal open={calendarVisible} onClose={() => setCalendarVisible(false)}>
          <RangeCalendar
            size="m"
            onUpdate={(value) => {
              handleSearchChange(value);
            }}
          />
          {/* <Button
                  width="max"
                  view="outlined-action"
                  size="m"
                  onClick={() => {
                    dispatch(
                      setDateRange({
                        start: { _timestamp: 0 },
                        end: { _timestamp: 0 },
                      }),
                    );
                  }}
                >
                  Очистить даты
                </Button> */}
        </Modal>
      </Row>
    </>
  );
};
