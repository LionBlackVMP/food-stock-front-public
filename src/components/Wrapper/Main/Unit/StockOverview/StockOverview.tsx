import {
  Button,
  Card,
  Checkbox,
  Col,
  Pagination,
  Row,
  Switch,
  Table,
  TableSortState,
  Text as TextG,
  TextInput,
  withTableSorting,
} from "@gravity-ui/uikit";

/// <reference types="@gravity-ui/uikit" />

import { FC, useEffect, useMemo, useState } from "react";

import { useParams } from "react-router-dom";
import { RootState } from "@/redux/store";
import { useSelector } from "react-redux";
import {
  getFormattedCurrency,
  getLocalNumber,
  getMeasurementUnit,
  setCloseProducts,
  setColor,
  useAppDispatch,
  useResizeHandler,
} from "@/hooks/hooks";
import {
  clearFetchStatus,
  excludeIngredient,
  fetchStockOverview,
  setPageSize,
  setPagination,
  setSearchQuery,
  setSortedData,
  setfilteredData,
} from "@/redux/slices/commonTables/stockOverviewSlice";

const MyTable = withTableSorting(Table);

export const StockOverview: FC = () => {
  const dispatch = useAppDispatch();
  const { id } = useParams();
  const {
    filteredData,
    pagination,
    searchQuery,
    summ,
    data,
    lastUpdate,
    fetchStatus,
  } = useSelector((state: RootState) => state.stockOverview);

  const [cardTheme, setCardTheme] = useState<"normal" | "success" | "danger">(
    "normal",
  );
  const [hideExcludedItems, setHideExcludedItems] = useState<boolean>(true);

  const { cardRef, descriptionRef, bottomRef } = useResizeHandler({
    pagination,
    filteredData,
    setPagination,
    dispatch,
    rowHeight: 48,
    setPageSize,
  });

  useEffect(() => {
    if (id) dispatch(fetchStockOverview(id));
  }, [dispatch, id]);

  const visibleData = useMemo(() => {
    return hideExcludedItems
      ? filteredData.filter((row) => !row.is_exclude)
      : filteredData;
  }, [filteredData, hideExcludedItems]);

  const paginatedData = useMemo(() => {
    const startIndex = (pagination.page - 1) * pagination.pageSize;
    return visibleData.slice(startIndex, startIndex + pagination.pageSize);
  }, [visibleData, pagination.page, pagination.pageSize]);

  const handleSearchChange = (value: string) => {
    dispatch(setSearchQuery(value));
  };

  const handlePageChange = (page: number) => {
    dispatch(setPagination({ ...pagination, page }));
  };

  const checkFetchStatus = (fetchStatus: string) => {
    if (!["", "loading"].includes(fetchStatus)) {
      if (fetchStatus === "success") setCardTheme("success");
      if (fetchStatus === "error") setCardTheme("danger");

      setTimeout(() => {
        setCardTheme("normal");
      }, 3000);

      dispatch(clearFetchStatus());
    }
  };

  useEffect(() => {
    checkFetchStatus(fetchStatus);
  }, [fetchStatus]);

  const isWithinLimit = (item: {
    quantity: number;
    avg_weekend_expense: number;
    avg_weekday_expense: number;
  }) => {
    const avgPerDay = item.avg_weekend_expense + item.avg_weekday_expense;
    const remainingDays = item.quantity / avgPerDay;

    return !(remainingDays > 370);
  };
  const setDateClosed = (
    item: {
      quantity: number;
      avg_weekend_expense: number;
      avg_weekday_expense: number;
    },
    daysLeft: number,
  ) => {
    if (
      item.avg_weekend_expense &&
      item.avg_weekday_expense &&
      item.quantity > 0 &&
      isWithinLimit(item)
    ) {
      return setCloseProducts(daysLeft, true);
    } else {
      return "Не определено";
    }
  };

  const handleToggle = () => {
    setHideExcludedItems((prev) => !prev);
  };

  const changeExclude = (item: { is_exclude: boolean; id: string }) => {
    const params = {
      unitId: id as string,
      ingredientId: item.id,
      excludeStatus: {
        is_exclude: !item.is_exclude,
      },
    };
    dispatch(excludeIngredient(params));
  };
  const columns = useMemo(() => {
    return [
      {
        id: "name",
        name: "Название продукта",
        meta: { defaultSortOrder: "desc", sort: true },
      },
      { id: "supplier_name", name: "Поставщик" },
      {
        id: "quantity",
        name: "Количество",
        align: "end" as "end",
        template: (item: any) =>
          `${item.quantity} ${getMeasurementUnit(item.measurement_unit)}`,
      },
      {
        id: "avg_weekend_expense",
        name: () => (
          <>
            Ср. расход в <br /> будни / выходные
          </>
        ),
        align: "end" as "end",
        template: (item: any) => (
          <span>
            {getLocalNumber(item.avg_weekday_expense, item.currency)} /{" "}
            {getLocalNumber(item.avg_weekend_expense, item.currency)}
          </span>
        ),
      },
      {
        id: "days_until_balance_runs_out",
        name: "На сколько хватит",
        meta: {
          defaultSortOrder: "asc",
          sort: true,
        },
        template: (item: any) => {
          const daysLeft = item.days_until_balance_runs_out;
          const color = setColor(daysLeft);

          const dateClosed = setDateClosed(item, daysLeft);
          return <span style={{ color: color }}>{dateClosed}</span>;
        },
      },
      {
        id: "is_exclude",
        name: () => (
          <>
            Исключить <br />
            или Вернуть
          </>
        ),

        meta: {
          defaultSortOrder: "asc",
          sort: true,
        },
        align: "center" as "center",
        template: (item: any) => {
          return (
            <Button
              width="max"
              view={item.is_exclude ? "outlined-success" : "outlined-action"}
              size="s"
              onClick={() => changeExclude(item)}
            >
              {item.is_exclude ? "Вернуть" : "Исключить"}
            </Button>
          );
        },
      },
      {
        id: "is_stopped",
        name: "В стопе",
        meta: {
          defaultSortOrder: "asc",
          sort: true,
        },
        align: "center" as "center",
        template: (item: any) => {
          return <Checkbox size="l" checked={item.is_stopped} disabled />;
        },
      },
      {
        id: "price_per_unit",
        name: `Цена за единицу`,
        align: "end" as "end",
        template: (item: any) =>
          getFormattedCurrency(item.price_per_unit, item.currency),
      },
      {
        id: "balance_in_money",
        name: "Сумма на складе",
        align: "end" as "end",
        meta: {
          defaultSortOrder: "asc",
          sort: true,
        },
        sortValue: (item: any) => item.balance_in_money,
        template: (item: any) =>
          getFormattedCurrency(item.balance_in_money, item.currency),
      },
      {
        id: "calculated_at",
        name: "Время расчета в Додо ИС",
        meta: {
          defaultSortOrder: "asc",
          sort: true,
        },
        template: (item: any) => {
          return <span>{item.calculated_at}</span>;
        },
      },
    ];
  }, [filteredData]);

  const sortValues = (state: TableSortState) => {
    if (state.length === 0) {
      dispatch(setfilteredData(data));

      return searchQuery && handleSearchChange(searchQuery);
    }

    const { order, column }: { order: "asc" | "desc"; column: string } =
      state[0];

    dispatch(setSortedData({ order, column }));
  };

  return (
    <>
      <Row space="2">
        <Col s="12">
          <Card className="cardContainer" ref={cardRef} theme={cardTheme}>
            <div>
              <div ref={descriptionRef}>
                <h2 style={{ textAlign: "left" }}>Складские остатки</h2>
                <Row space="2">
                  <Col s="12" m="6">
                    <TextG color="secondary">
                      Это улучшенная система контроля складских остатков. Здесь
                      вы можете легко узнать{" "}
                      <TextG color="danger">отрициательные остатки</TextG>,
                      расход сырья, остановку ингредиента и нынешний остаток
                      подразделения. Также вы можете исключить ингредиент из
                      склада, если он более неактуальный.
                    </TextG>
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
                  <Col s="12" m="4" l="3">
                    <TextInput
                      // className={styles.search}
                      size="l"
                      hasClear
                      placeholder="Поиск по имени"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => handleSearchChange(e.target.value)}
                    />
                  </Col>
                  <Col s="12" m="4" l="4">
                    <label
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <Switch
                        size="l"
                        onChange={handleToggle}
                        defaultChecked={hideExcludedItems}
                      />
                      Скрыть исключенные продукты
                    </label>
                  </Col>
                  <Col
                    s="12"
                    m="4"
                    l="5"
                    style={{ textAlign: "right", opacity: 0.5 }}
                  >
                    Данные обновлены: {lastUpdate}
                  </Col>
                </Row>
              </div>
              <MyTable
                data={paginatedData}
                columns={columns}
                onSortStateChange={sortValues}
                width="max"
              />
            </div>
            <div ref={bottomRef}>
              <Row
                space="2"
                style={{ marginTop: "auto", alignItems: "center" }}
              >
                <Col s="12" m="6">
                  <Pagination
                    page={pagination.page}
                    pageSize={pagination.pageSize}
                    total={visibleData.length}
                    onUpdate={(page) => handlePageChange(page)}
                  />
                </Col>
                <Col
                  s="12"
                  m="6"
                  style={{
                    width: "200px",
                    textAlign: "right",
                    height: "auto",
                    padding: "10px",
                    marginLeft: "auto",
                    display: "flex",
                    justifyContent: "right",
                    alignItems: "center",
                  }}
                >
                  <Card
                    theme="info"
                    size="l"
                    style={{
                      width: "300px",
                      height: "auto",
                      padding: "10px",
                      marginLeft: "20px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      textAlign: "center",
                    }}
                  >
                    {" "}
                    Сумма склада:{" "}
                    {filteredData[0]?.currency &&
                      getFormattedCurrency(summ ?? 0, filteredData[0].currency)}
                  </Card>
                  <Card
                    theme="normal"
                    size="l"
                    style={{
                      width: "300px",
                      height: "auto",
                      padding: "10px",
                      marginLeft: "20px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      textAlign: "center",
                    }}
                  >
                    {" "}
                    Лимит склада:{" "}
                    {filteredData[0]?.currency &&
                      getFormattedCurrency(summ ?? 0, filteredData[0].currency)}
                  </Card>
                </Col>
              </Row>
            </div>
          </Card>
          <Col />
        </Col>
        <Col />
      </Row>
    </>
  );
};
