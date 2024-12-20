import { FC } from "react";
import { Alert, Col } from "@gravity-ui/uikit";
import { AlertType } from "../../../../../redux/slices/unitSlice";

export const UnitAlerts: FC<{ alerts: AlertType[] }> = ({ alerts }) => {
  const style = {
    margin: "4px 4px 1px 14px",
  };

  return (
    <>
      {alerts.map((el, index) => (
        <Col
          style={{
            padding: "0px",
          }}
          key={index}
          s="12"
          l="6"
        >
          <Alert
            key={index}
            layout="horizontal"
            title={el.header}
            theme="danger" // Вы можете добавить логику для определения темы
            message={el.text}
            style={style}
          />
        </Col>
      ))}
    </>
  );
};
