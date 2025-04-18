import { FC, useCallback, useEffect, useMemo } from "react";
import { Alert, Card, Col, Pagination, Row } from "@gravity-ui/uikit";
import { UnitAlerts } from "../UnitAlerts";
import { Stock } from "../Stock";
import { useParams } from "react-router-dom";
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
import {
  removeTutorialAlert,
  toggleTutorial,
} from "@/redux/slices/tutorialSlice";
import debounce from "lodash.debounce";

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
  const { endedTutorial } = useSelector((state: RootState) => state.tutorial);

  useEffect(() => {
    if (id) dispatch(fetchUnitContent(id));
  }, [dispatch, id]);

  useEffect(() => {
    dispatch(setFilteredCloseProducts());
    dispatch(setFilteredEndedProducts());
  }, [closePagination.pageSize, endedPagination.pageSize]);

  useEffect(() => {
    const handleResize = debounce(() => {
      const pageSize = calculatePageSize(70);

      const updates = [];

      if (closePagination.pageSize !== pageSize) {
        const maxPage = Math.ceil(unit?.close_products.length / pageSize);
        updates.push(() =>
          dispatch(
            setClosePagination({
              pageSize,
              page: Math.min(closePagination.page, maxPage) || 1,
            }),
          ),
        );
      }

      if (endedPagination.pageSize !== pageSize) {
        const maxPage = Math.ceil(unit?.ended_products.length / pageSize);
        updates.push(() =>
          dispatch(
            setEndedPagination({
              pageSize,
              page: Math.min(endedPagination.page, maxPage) || 1,
            }),
          ),
        );
      }

      updates.forEach((update) => update());
    }, 200);

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [
    dispatch,
    closePagination.pageSize,
    closePagination.page,
    endedPagination.pageSize,
    endedPagination.page,
    unit?.close_products.length,
    unit?.ended_products.length,
  ]);

  const handlePaginationUpdate = useCallback(
    (type: string, page: number, pageSize: number) => {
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
    },
    [dispatch],
  );

  const renderPagination = useCallback(
    (
      type: string,
      page: number,
      pageSize: number,
      total: number | undefined,
    ) => (
      <div
        style={{ marginTop: "10px", display: "flex", justifyContent: "center" }}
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
    ),
    [handlePaginationUpdate],
  );

  const cardConfig = useMemo(
    () => [
      {
        title: "Скоро закончатся",
        description: "Все ингредиенты, которым осталось меньше 3 дней",
        ingredientsUpdateTime: unit.close_ingredients_update,
        products: filteredCloseProducts,
        isEnded: false,
        paginationType: "close",
        pagination: closePagination,
        totalItems: unit?.close_products.length,
      },
      {
        title: "Продукты в стопе",
        description: "Все ингредиенты и продукты, которые поставлены в стоп",
        productsUpdateTime: unit.stop_products_update,
        ingredientsUpdateTime: unit.stops_ingredients_update,
        products: filteredEndedProducts,
        isEnded: true,
        paginationType: "ended",
        pagination: endedPagination,
        totalItems: unit?.ended_products.length,
      },
    ],
    [
      unit,
      filteredCloseProducts,
      filteredEndedProducts,
      closePagination,
      endedPagination,
    ],
  );

  const openTutorial = () => {
    dispatch(toggleTutorial(true));
  };

  return (
    <>
      <Row space="2">
        <Col s="12" style={{ margin: "0 5px" }}>
          {!endedTutorial && (
            <Alert
              theme="info"
              layout="vertical"
              title="Познакомьтесь с возможностями нашего сервиса!"
              onClose={() => dispatch(removeTutorialAlert())}
              actions={
                <Alert.Action view="normal" onClick={() => openTutorial()}>
                  Узнать о возможностях
                </Alert.Action>
              }
              message="Прежде чем начать работу с нашим сервисом, ознакомьтесь с нашими функциями и возможностями, чтобы как можно эффективней использовать наш сервис в работе!"
            />
          )}
        </Col>
        <Col s="12" style={{ margin: "0 5px" }}>
          <Alert
            theme="info"
            layout="vertical"
            title="Обратная связь"
            actions={
              <Alert.Action
                view="normal"
                onClick={() => {
                  window.open("https://t.me/anrera_dodo", "_blank");
                }}
              >
                Оставить обратную связь
              </Alert.Action>
            }
            message="Мы будем крайне признательны, если вы оставите свою обратную связь о сервисе!"
          />
        </Col>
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
              productsUpdateTime,
              ingredientsUpdateTime,
            },
            index,
          ) => (
            <Col s="12" l="6" key={index}>
              <Card view="clear" style={style}>
                <Card view="clear">
                  <Col s="12" style={titleStyle}>
                    {title}
                  </Col>
                  <Col s="12" style={descriptionStyle}>
                    {description}
                  </Col>
                  <Row space="0">
                    <Col
                      s="12"
                      l="6"
                      style={{ ...descriptionStyle, textAlign: "left" }}
                    >
                      {"Данные ингредиентов обновлены: " +
                        ingredientsUpdateTime}
                    </Col>
                    <Col
                      s="12"
                      l="6"
                      style={{ ...descriptionStyle, textAlign: "right" }}
                    >
                      {isEnded &&
                        "Данные продуктов обновлены: " + productsUpdateTime}
                    </Col>
                  </Row>
                  <Stock products={products} isEnded={isEnded} />
                </Card>
                <Col s="12">
                  <Card view="clear" style={{ marginBottom: "15px" }}>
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
