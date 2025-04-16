import { Alert, Card, Col, Row } from "@gravity-ui/uikit";
import { FC, useEffect } from "react";

import { useParams } from "react-router-dom";
import { RootState } from "@/redux/store";
import { useSelector } from "react-redux";
import { getAlertTheme, useAppDispatch } from "@/hooks/hooks";

import {
  UpcomingDeliveriesData,
  fetchUpcomingDeliveries,
} from "@/redux/slices/commonTables/upcomingDeliveriesSlice";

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

export const UpcomingDeliveries: FC = () => {
  const dispatch = useAppDispatch();
  const { id } = useParams();
  const { data } = useSelector((state: RootState) => state.upcomingDeliveries);

  useEffect(() => {
    if (id) dispatch(fetchUpcomingDeliveries(id));
  }, [dispatch, id]);

  const setText = (el: UpcomingDeliveriesData) => {
    return (
      <>
        <Col>
          ID поставки (уведомления): <b>{el.id}</b>
        </Col>
        <Col>
          Имя поставщика: <b>{el.supplier_name}</b>
        </Col>
        <Col>
          Ожидаемая дата поставки: <b>{el.supply_date}</b>
        </Col>
        <Col>
          Дата ближайшего уведомления: <b>{el.change_time}</b>
        </Col>
        <Col>
          Регулярность поставщика:{" "}
          <b>{el.is_regular ? "регулярный" : "ненормированный"}</b>
        </Col>
      </>
    );
  };
  const renderAlerts = () => {
    return data.map((el, index) => (
      <Col
        style={{
          padding: "5px 0 0 8px",
          whiteSpace: "pre-wrap",
        }}
        key={index}
        s="12"
        l="4"
      >
        <Alert
          style={{
            margin: "5px",
          }}
          key={index}
          layout="vertical"
          title={el.state}
          theme={getAlertTheme(el.type)}
          message={setText(el)}
        />
      </Col>
    ));
  };
  return (
    <>
      <Row space="2">
        <Col s="12">
          <Card view="clear">
            <Card view="clear">
              <Col style={titleStyle}>Ближайшие поставки</Col>
              <Col style={descriptionStyle}> </Col>
              <Row space="2" style={{ marginTop: "0" }}>
                {data ? (
                  renderAlerts()
                ) : (
                  <Col
                    s="12"
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      marginTop: "20px",
                    }}
                  >
                    Здесь пока ничего нет
                  </Col>
                )}
              </Row>
            </Card>
          </Card>
        </Col>
      </Row>
    </>
  );
};
