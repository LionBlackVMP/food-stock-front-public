import {
  Button,
  Card,
  Col,
  Modal,
  Pagination,
  Row,
  Table,
  TableSortState,
  withTableSorting,
} from "@gravity-ui/uikit";
import { FC, useEffect, useMemo, useState } from "react";
import { Outlet, useNavigate, useParams } from "react-router-dom";

import { RangeCalendar } from "@gravity-ui/date-components";

import { RootState } from "@/redux/store";
import { useSelector } from "react-redux";
import {
  getFormattedCurrency,
  removeSecondsFromDate,
  resizeChanged,
  setColor,
  useAppDispatch,
} from "@/hooks/hooks";
import {
  fetchRecentArrivals,
  setDateRange,
  setPagination,
  setSortedData,
  setfilteredData,
} from "@/redux/slices/commonTables/recentArrivalsSlice";

const MyTable = withTableSorting(Table);

export const RecentArrivals: FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { id } = useParams();
  const { filteredData, pagination, data, dateRange, lastUpdate } = useSelector(
    (state: RootState) => state.recentArrivals,
  );
  const [sum, setSum] = useState(0);
  const [calendarVisible, setCalendarVisible] = useState(false); // Состояние для модального окна

  useEffect(() => {
    if (id) dispatch(fetchRecentArrivals(id));
  }, [dispatch, id]);

  useEffect(() => {
    const totalSum = filteredData.reduce((acc, item) => acc + item.summ, 0);
    setSum(totalSum);
  }, [filteredData]);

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
      55,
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

  const columns = useMemo(() => {
    return [
      {
        id: "supplied_at_local",
        name: "Дата приёма",
        meta: {
          defaultSortOrder: "asc",
          sort: true,
        },
        sortValue: (item: any) => item.supplied_at_local,
        template: (item: any) => {
          const daysLeft = item.supplied_at_local;

          const color = setColor(daysLeft);

          return (
            <span style={{ color: color }}>
              {removeSecondsFromDate(daysLeft)}
            </span>
          );
        },
      },
      { id: "invoice_number", name: "Номер" },
      { id: "supplier_name", name: "Поставщик" },
      {
        id: "summ",
        name: "Сумма",
        align: "end" as "end",
        meta: {
          defaultSortOrder: "asc",
          sort: true,
        },
        sortValue: (item: any) => item.summ,
        template: (item: any) => getFormattedCurrency(item.summ, "RUB"),
      },
      {
        id: "",
        name: "",
        template: (item: any) => (
          <Button
            width="max"
            view="outlined-action"
            size="m"
            onClick={() =>
              navigate(
                `/unit/${id}/recentarrivals/invoice?invoice_number=${encodeURIComponent(item.invoice_number)}`,
              )
            }
          >
            Посмотреть поставку
          </Button>
        ),
      },
    ];
  }, [id, data]);

  return (
    <>
      <Row space="2">
        <Col />
        <Col s="12" xxl="10" xxxl="8">
          <Card className="cardContainer">
            <div>
              <h2 style={{ textAlign: "center" }}>Последние приходы</h2>
              <Row
                space="2"
                style={{ alignItems: "right", justifyContent: "space-between" }}
              >
                <Col s="12" style={{ textAlign: "right", opacity: 0.5 }}>
                  Данные обновлены: {lastUpdate}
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
                <Col s="6" m="4" l="4" xxl="3">
                  <Button
                    width="max"
                    view="outlined-action"
                    size="l"
                    onClick={() => setCalendarVisible(true)} // Открытие модального окна
                  >
                    Открыть Календарь
                  </Button>
                </Col>
                <Col s="6" m="4" l="4" xxl="3" style={{ textAlign: "right" }}>
                  <Button
                    width="max"
                    view="outlined-action"
                    size="l"
                    onClick={() => navigate(`/unit/${id}`)}
                  >
                    Вернуться обратно
                  </Button>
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
                  <Card
                    theme="info"
                    size="l"
                    style={{
                      width: "200px",
                      height: "auto",
                      padding: "10px",
                      marginLeft: "auto",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      textAlign: "center",
                    }}
                  >
                    {getFormattedCurrency(sum, "RUB")}
                  </Card>
                </Col>
              </Row>
            </div>
          </Card>
          <Col />
        </Col>
        <Col />
      </Row>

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

      <Outlet />
    </>
  );
};
