import {
  Card,
  Col,
  Pagination,
  Row,
  Table,
  TableSortState,
  Text as TextG,
  TextInput,
  withTableSorting,
} from "@gravity-ui/uikit";
import { FC, useEffect, useMemo } from "react";

import { useParams } from "react-router-dom";

import styles from "./ClusterSearch.module.scss";
import { RootState } from "@/redux/store";
import { useSelector } from "react-redux";
import {
  formatPhoneNumber,
  getMeasurementUnit,
  setCloseProducts,
  setColor,
  useAppDispatch,
  useResizeHandler,
} from "@/hooks/hooks";
import {
  fetchClusterSearch,
  setPageSize,
  setPagination,
  setSearchQuery,
  setSortedData,
  setfilteredData,
} from "@/redux/slices/commonTables/clusterSearchSlice";

const MyTable = withTableSorting(Table);

export const ClusterSearch: FC = () => {
  //const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { id } = useParams();
  const { filteredData, pagination, searchQuery, data } = useSelector(
    (state: RootState) => state.clusterSearch,
  );
  useEffect(() => {
    if (data.length > 0 && searchQuery) {
      dispatch(setSearchQuery(searchQuery));
    }
  }, [data, searchQuery, dispatch]);
  useEffect(() => {
    if (id) dispatch(fetchClusterSearch(id));
  }, [dispatch, id]);
  const { cardRef, descriptionRef, bottomRef } = useResizeHandler({
    pagination,
    filteredData,
    setPagination,
    dispatch,
    setPageSize,
  });
  const paginatedData = useMemo(() => {
    const startIndex = (pagination.page - 1) * pagination.pageSize;
    return filteredData.slice(startIndex, startIndex + pagination.pageSize);
  }, [filteredData, pagination.page, pagination.pageSize]);

  const handleSearchChange = (value: string) => {
    dispatch(setSearchQuery(value));
  };

  const handlePageChange = (page: number) => {
    dispatch(setPagination({ ...pagination, page }));
  };

  const columns = useMemo(() => {
    return [
      {
        id: "name",
        name: "Название продукта",
        meta: { defaultSortOrder: "desc", sort: true },
      },
      {
        id: "quantity",
        name: "Остаток на складе соседа",
        align: "end" as "end",
        template: (item: any) =>
          `${item.quantity} ${getMeasurementUnit(item.measurement_unit)}`,
      },
      {
        id: "unit_name",
        name: "Название подразделения соседа",
        meta: { defaultSortOrder: "desc", sort: true },
      },
      {
        id: "days_until_balance_runs_out",
        name: "Дата окончания",
        meta: {
          defaultSortOrder: "asc",
          sort: true,
        },
        template: (item: any) => {
          const daysLeft = item.days_until_balance_runs_out;
          const color = setColor(daysLeft);

          return (
            <span style={{ color: color }}>{setCloseProducts(daysLeft)}</span>
          );
        },
      },
      {
        id: "contact_phone",
        name: "Контакты",
        meta: { defaultSortOrder: "desc", sort: true },
        template: (item: any) => {
          return formatPhoneNumber(item.contact_phone);
        },
      },
    ];
  }, [filteredData]);

  //console.log();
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
          <Card className="cardContainer" ref={cardRef}>
            <div>
              <div ref={descriptionRef}>
                <h2 style={{ textAlign: "left" }}>Склад сети</h2>
                <Col s="12" m="6">
                  <TextG color="secondary">
                    В данном разделе вы можете просмотреть склад всей своей сети
                    для поиска или анализа остатков всего сырья во всех
                    пиццериях.
                  </TextG>
                </Col>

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
                      size="l"
                      hasClear
                      placeholder="Поиск по имени"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => handleSearchChange(e.target.value)}
                    />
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
                <Col s="12" m="3">
                  <Pagination
                    page={pagination.page}
                    pageSize={pagination.pageSize}
                    total={filteredData.length}
                    onUpdate={(page) => handlePageChange(page)}
                  />
                </Col>
                <Col />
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
