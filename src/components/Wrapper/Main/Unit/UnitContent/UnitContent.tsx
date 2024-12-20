import { FC, useEffect } from "react";
import { Button, Card, Col, Pagination, Row } from "@gravity-ui/uikit";
import { UnitAlerts } from "../UnitAlerts";
import { Stock } from "../Stock";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { useAppDispatch } from "@/hooks/hooks";
import {
  fetchUnitContent,
  setAlertsPagination,
  setClosePagination,
  setEndedPagination,
  setFilteredAlerts,
  setFilteredCloseProducts,
  setFilteredEndedProducts,
} from "@/redux/slices/unitSlice";
interface ButtonData {
  label: string;
  view:
    | "flat"
    | "outlined-info"
    | "normal"
    | "action"
    | "outlined"
    | "outlined-success"
    | "outlined-warning"
    | "outlined-danger"
    | "outlined-utility"
    | "outlined-action"
    | "raised"
    | undefined;
  route: string;
}

const buttonsData: ButtonData[] = [
  {
    label: "Помощник заказа поставки",
    view: "outlined-action",
    route: "/orderhelper",
  },
  {
    label: "Последние приходы",
    view: "outlined-action",
    route: "/recentarrivals",
  },
  {
    label: "Складские остатки",
    view: "outlined-action",
    route: "/stockoverview",
  },
  { label: "Последние ревизии", view: "outlined-action", route: "/revisions" },
  { label: "Калькулятор ВЗ", view: "outlined-action", route: "" },
  { label: "Настройки", view: "outlined", route: "#" },
];

const style: React.CSSProperties = {
  minHeight: "720px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
};

const titleStyle = {
  padding: "15px 7px 5px",
  fontSize: "18px",
  fontWeight: 500,
  flexGrow: "0",
};
const descriptionStyle = {
  padding: "0px 7px 5px",
  fontSize: "14px",
  opacity: "0.5",
};

export const UnitContent: FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const {
    unit,
    alertsPagination,
    closePagination,
    endedPagination,
    filteredAlerts,
    filteredCloseProducts,
    filteredEndedProducts,
  } = useSelector((state: RootState) => state.unit);

  useEffect(() => {
    if (id) dispatch(fetchUnitContent(id));
  }, [dispatch]);

  useEffect(() => {
    dispatch(setFilteredAlerts());
  }, [alertsPagination, unit]);

  useEffect(() => {
    dispatch(setFilteredCloseProducts());
  }, [closePagination, unit]);

  useEffect(() => {
    dispatch(setFilteredEndedProducts());
  }, [endedPagination, unit]);

  const handlePaginationUpdate = (
    type: string,
    page: number,
    pageSize: number,
  ) => {
    if (type === "alerts") {
      dispatch(setAlertsPagination({ page, pageSize }));
      dispatch(setFilteredAlerts());
    } else if (type === "close") {
      dispatch(setClosePagination({ page, pageSize }));
      dispatch(setFilteredCloseProducts());
    } else if (type === "ended") {
      dispatch(setEndedPagination({ page, pageSize }));
      dispatch(setFilteredEndedProducts());
    }
  };

  const renderPagination = (
    type: string,
    page: number,
    pageSize: number,
    total: number | undefined,
  ) => (
    <div
      style={{
        marginTop: "10px",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Pagination
        page={page}
        pageSize={pageSize}
        total={total}
        onUpdate={(page, pageSize) =>
          handlePaginationUpdate(type, page, pageSize)
        }
        size="l"
      />
    </div>
  );

  const cardConfig = [
    {
      title: "Скоро закончатся",
      description: "Все ингредиенты и продукты, которым осталось меньше 3 дней",
      products: filteredCloseProducts,
      isEnded: false,
      paginationType: "close",
      pagination: closePagination,
      totalItems: unit?.close_products.length,
    },
    {
      title: "Продукты в стопе",
      description: "Все ингредиенты и продукты, которые поставлены в стоп",
      products: filteredEndedProducts,
      isEnded: true,
      paginationType: "ended",
      pagination: endedPagination,
      totalItems: unit?.ended_products.length,
    },
  ];

  return (
    <>
      <Row space="2">
        {buttonsData.map(({ label, view, route }) => (
          <Col s="12" m="6" l="2" key={route}>
            <Button
              width="max"
              view={view}
              size="xl"
              onClick={() => navigate(`/unit/${id}${route}`)}
            >
              {label}
            </Button>
          </Col>
        ))}
      </Row>
      <Row space="2">
        <Col s="12">
          <Card view="clear">
            <Card view="clear">
              <Col style={titleStyle}>Уведомления</Col>
              <Col style={descriptionStyle}>
                {unit?.alerts.length === 0
                  ? "Здесь пока ничего нет, но вы держитесь"
                  : ""}
              </Col>
              <Row space="2">
                <UnitAlerts alerts={filteredAlerts} />
              </Row>
            </Card>
          </Card>
          {unit?.alerts.length > 0 &&
            renderPagination(
              "alerts",
              alertsPagination.page,
              alertsPagination.pageSize,
              unit?.alerts.length,
            )}
        </Col>

        {cardConfig.map(
          (
            {
              title,
              description,
              products,
              isEnded,
              paginationType,
              pagination,
              totalItems,
            },
            index,
          ) => (
            <Col s="12" l="6" key={index}>
              <Card view="clear" style={style}>
                <Card view="clear">
                  <Col style={titleStyle}>{title}</Col>
                  <Col style={descriptionStyle}>{description}</Col>
                  <Stock products={products} isEnded={isEnded} />
                </Card>
                <Col s="12">
                  <Card
                    view="clear"
                    style={{
                      marginBottom: "15px",
                    }}
                  >
                    {renderPagination(
                      paginationType,
                      pagination.page,
                      pagination.pageSize,
                      totalItems,
                    )}
                  </Card>
                </Col>
              </Card>
            </Col>
          ),
        )}
      </Row>
    </>
  );
};
