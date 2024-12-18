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
    | undefined; // добавьте undefined, если поле может быть не задано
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
  { label: "Настройки", view: "outlined", route: "/settings" },
];

const style: React.CSSProperties = {
  height: "76vh",
  minHeight: "500px",
  margin: "0 10px 5px",
  display: "flex",
  flexDirection: "column",
  alignSelf: "flex-start",
};

/*const styleRow = {
    justifyContent: 'flex-end',
    padding: '15px 0',
}; */

const titleStyle = {
  height: "40px",
  padding: "15px 7px 5px",
  fontSize: "18px",
  fontWeight: 500,
  flexGrow: "0",
  // textAlign: 'center' as const,
};
const descriptionStyle = {
  height: "20px",
  padding: "0px 7px 5px",
  fontSize: "14px",
  opacity: "0.5",
  //fontWeight: 500,
  flexGrow: "0",
  // textAlign: 'center' as const,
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

  const handlePaginationUpdate = (
    type: "alerts" | "close" | "ended",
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

  const renderPagination = (
    type: "alerts" | "close" | "ended",
    page: number,
    pageSize: number,
    total: number | undefined,
  ) => (
    <div
      style={{
        marginTop: "auto",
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
  useEffect(() => {
    dispatch(setFilteredAlerts());
  }, [alertsPagination, unit.alerts]);

  // useEffect(() => {
  //     dispatch(setFilteredCloseProducts());
  // }, [closePagination, unit.close_products]);

  useEffect(() => {
    dispatch(setFilteredEndedProducts());
  }, [endedPagination, unit.ended_products]);

  const cardData = [
    {
      title: "Уведомления",
      description: "Здесь пока ничего нет, но вы держитесь",
      content: (
        <>
          <UnitAlerts alerts={filteredAlerts} />
          {renderPagination(
            "alerts",
            alertsPagination.page,
            alertsPagination.pageSize,
            unit?.alerts.length,
          )}
        </>
      ),
    },
    {
      title: "Cкоро закончится",
      description: "Все ингредиенты и продукты, которым осталось меньше 3 дней",
      content: (
        <>
          <Stock products={filteredCloseProducts} isEnded={false} />
          {renderPagination(
            "close",
            closePagination.page,
            closePagination.pageSize,
            unit?.close_products.length,
          )}
        </>
      ),
    },
    {
      title: "Продукты в стопе",
      description: "Все ингредиенты и продукты, которые поставлены в стоп",
      content: (
        <>
          <Stock products={filteredEndedProducts} isEnded={true} />
          {renderPagination(
            "ended",
            endedPagination.page,
            endedPagination.pageSize,
            unit?.ended_products.length,
          )}
        </>
      ),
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

      <Card style={{ marginTop: "15px" }}>
        <Row space="0">
          {cardData.map(({ title, description, content }, index) => (
            <Col s="12" l="4" key={index}>
              <Card view="clear" style={style}>
                <Col style={titleStyle}>{title}</Col>
                <Col style={descriptionStyle}>{description}</Col>
                {content}
              </Card>
            </Col>
          ))}
        </Row>
      </Card>
    </>
  );
};
