import React, { FC, useEffect, useMemo, useState } from "react";

import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  setCloseProducts,
  setEndedProducts,
  useAppDispatch,
  useResizeHandler,
} from "@/hooks/hooks";
import {
  OrderHelperData,
  deleteSelectedRows,
  fetchOrderHelper,
  setPageSize,
  setPagination,
  setSearchQuery,
  setSelectedRows,
  setSortedData,
  setfilteredData,
} from "@/redux/slices/commonTables/orderHelperSlice";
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
  TextInput,
  withTableSelection,
  withTableSorting,
} from "@gravity-ui/uikit";
import styles from "./OrderHelper.module.scss";
import { RootState } from "@/redux/store";

const MyTable = withTableSorting(withTableSelection(Table));

const columns = [
  {
    id: "supplier_name",
    name: "Имя поставщика",
    meta: { defaultSortOrder: "desc", sort: true },
  },
  { id: "stock_name", name: "Название Продукта" },
  { id: "status", name: "Когда закончится" },
];

const text: React.CSSProperties = {
  textAlign: "center",
};

export const OrderHelper: FC = () => {
  //const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { id } = useParams();
  const [open, setOpen] = useState(false);
  const { filteredData, pagination, searchQuery, selectedRowIds, data } =
    useSelector((state: RootState) => state.orderHelper);
  const isButtonDisabled = selectedRowIds.length === 0;

  useEffect(() => {
    if (id) dispatch(fetchOrderHelper(id));
  }, [dispatch, id]);

  const handleSearchChange = (value: string) => {
    dispatch(setSearchQuery(value));
  };

  const handlePageChange = (page: number) => {
    dispatch(setPagination({ ...pagination, page }));
    dispatch(setSelectedRows([]));
  };

  const handleDelete = () => {
    dispatch(deleteSelectedRows());
    setOpen(false);
  };

  const sortValues = (state: TableSortState) => {
    if (state.length === 0) {
      dispatch(setfilteredData(data));
      return searchQuery && handleSearchChange(searchQuery);
    }

    const { order, column }: { order: "asc" | "desc"; column: string } =
      state[0];

    dispatch(setSortedData({ order, column }));
  };

  const getEndTime = (data: OrderHelperData[]) => {
    return data.map((el) => ({
      ...el,
      status: el.is_stop
        ? setEndedProducts(String(el.end_date))
        : setCloseProducts(Number(el.days_until_balance_runs_out)),
    }));
  };

  const { cardRef, descriptionRef, bottomRef } = useResizeHandler({
    pagination,
    filteredData,
    setPagination,
    dispatch,
    setPageSize,
  });

  const paginatedData = useMemo(() => {
    const { page, pageSize } = pagination;
    const startIndex = (page - 1) * pageSize;
    const data = filteredData.slice(startIndex, startIndex + pageSize);

    return getEndTime(data);
  }, [filteredData, pagination]);

  return (
    <Row space="2">
      <Col />
      <Col s="12" xxl="9" xxxl="7">
        <Card className="cardContainer" ref={cardRef}>
          <div>
            <div ref={descriptionRef}>
              <h2 style={{ textAlign: "left" }}>Помощник заказа поставки</h2>
              <Col s="12" m="6">
                <TextG color="secondary">
                  Это инструмент учета всех ингредиентов, которые{" "}
                  <TextG color="warning">скоро закончатся</TextG> или{" "}
                  <TextG color="danger">уже закончились на складе</TextG>.
                  Благодаря отметкам вы можете при заказе поставки учесть, все
                  ли вы заказали, на случай, если склад не соответствует
                  действительности.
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
                    placeholder="Поиск по имени поставщика"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                  />
                </Col>
              </Row>
            </div>
            <MyTable
              width="max"
              data={paginatedData}
              columns={columns}
              onSelectionChange={(indexes: string[]) => {
                dispatch(setSelectedRows(indexes));
              }}
              onSortStateChange={sortValues}
              selectedIds={selectedRowIds.map(String)}
            />
          </div>

          <div ref={bottomRef}>
            <Row space="2" style={{ marginTop: "auto", alignItems: "center" }}>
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
                  view="outlined-success"
                  size="l"
                  onClick={() => setOpen(true)}
                  disabled={isButtonDisabled}
                >
                  Учесть выбранное
                </Button>
              </Col>
            </Row>
          </div>

          {open && (
            <Modal open={open} onClose={() => setOpen(false)}>
              <Card
                style={{
                  minHeight: "220px",
                  maxWidth: "500px",
                  margin: "20px 0px",
                  padding: "30px 20px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <Row space="5">
                  <Col style={text} s="12">
                    Вы действительно учли необходимые вам продукты?
                  </Col>
                  <Col style={text} s="12">
                    После подтверждения эти продукты будут удалены из списка
                  </Col>
                </Row>
                <Row space="5" style={{ marginTop: "auto" }}>
                  <Col s="5" m="4">
                    <Button
                      width="max"
                      view="outlined-danger"
                      size="l"
                      onClick={() => setOpen(false)}
                    >
                      Нет
                    </Button>
                  </Col>
                  <Col s="2" m="4" />
                  <Col s="5" m="4">
                    <Button
                      width="max"
                      view="outlined-success"
                      size="l"
                      onClick={handleDelete}
                    >
                      Да
                    </Button>
                  </Col>
                </Row>
              </Card>
            </Modal>
          )}
        </Card>
      </Col>
      <Col />
    </Row>
  );
};
