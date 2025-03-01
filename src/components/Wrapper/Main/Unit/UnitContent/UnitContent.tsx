import { FC, useEffect } from "react";
import { Button, Card, Col, Pagination, Row } from "@gravity-ui/uikit";
import { UnitAlerts } from "../UnitAlerts";
import { Stock } from "../Stock";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { calculatePageSize, useAppDispatch } from "@/hooks/hooks";
import {
  fetchUnitContent,
  setAlertsPagination,
  setClosePagination,
  setEndedPagination,
  setFilteredAlerts,
  setFilteredCloseProducts,
  setFilteredEndedProducts,
} from "@/redux/slices/unitSlice";
import debounce from "lodash.debounce";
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
  route?: string;
  blank?: string;
}

const buttonsData: ButtonData[] = [
  {
    label: "Склад сети",
    view: "outlined-action",
    route: "/clustersearch",
  },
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
  {
    label: "Калькулятор заказа",
    view: "outlined-action",
    blank:
      "https://officemanager.dodopizza.ru/OfficeManager/StockDeliveryCalculation",
  },
];

const style: React.CSSProperties = {
  minHeight: "80vh",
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
  }, [dispatch, id]);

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
      description: "Все ингредиенты, которым осталось меньше 3 дней",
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

  useEffect(() => {
    dispatch(setFilteredCloseProducts());

    const handleResize = debounce(() => {
      const pageSize = calculatePageSize(70);
      const startIndex = (closePagination.page - 1) * pageSize;

      if (
        startIndex >= unit?.close_products.length &&
        closePagination.page > 1
      ) {
        dispatch(
          setClosePagination({
            pageSize,
            page: closePagination.page - 1,
          }),
        );
      } else {
        dispatch(
          setClosePagination({
            ...closePagination,
            pageSize,
          }),
        );
      }
    }, 200);

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [closePagination]);

  useEffect(() => {
    const handleResize = debounce(() => {
      const pageSize = calculatePageSize(70);
      const startIndex = (endedPagination.page - 1) * endedPagination.pageSize;

      if (
        startIndex >= unit?.ended_products.length &&
        endedPagination.page > 1
      ) {
        dispatch(
          setEndedPagination({
            pageSize,
            page: endedPagination.page - 1,
          }),
        );
      } else {
        dispatch(
          setEndedPagination({
            ...endedPagination,
            pageSize,
          }),
        );
      }
    }, 200);

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [endedPagination]);

  return (
    <>
      <Row space="2" style={{ marginBottom: "10px" }}>
        <Col />
        <Col s="12" l="4">
          <Button
            width="max"
            view="outlined-action"
            size="xl"
            onClick={() => {
              navigate(`/unit/${id}/settings`);
            }}
          >
            Настройки
          </Button>
        </Col>
      </Row>
      <Row space="2">
        {buttonsData.map(({ label, view, route, blank }) => (
          <Col s="12" m="6" l="2" key={route || blank}>
            <Button
              width="max"
              view={view}
              size="xl"
              onClick={() => {
                if (route) {
                  navigate(`/unit/${id}${route}`);
                } else {
                  window.open(blank, "_blank");
                }
              }}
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
              <Row space="2" style={{ marginTop: "0" }}>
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
