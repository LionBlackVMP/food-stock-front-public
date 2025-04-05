import { FC } from "react";
import { Alert, Col, Flex } from "@gravity-ui/uikit";
import {
  AlertType,
  ButtonItem,
  postActionAlert,
  removeAlert,
} from "@/redux/slices/unitSlice";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch } from "@/hooks/hooks";
import { setActiveTab } from "@/redux/slices/headerSlice";

export const UnitAlerts: FC<{ alerts: AlertType[] }> = ({ alerts }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const getAlertTheme = (type: number) => {
    switch (type) {
      case 0:
        return "info";
      case 1:
        return "success";
      case 2:
        return "warning";
      case 3:
        return "danger";
      default:
        return "normal";
    }
  };

  const processAlertAction = (el: AlertType, button: ButtonItem) => {
    if (button.is_inventory_stock) {
      dispatch(setActiveTab("stockoverview"));
      navigate(`/unit/${id}/stockoverview`);
    } else if (button.external_link) {
      window.open(button.external_link, "_blank");
    } else {
      if (id)
        dispatch(
          postActionAlert({ unitId: id, id: el.id, buttonId: button.id }),
        );
    }
  };
  const handleClose = (alertId: number) => {
    if (id) dispatch(removeAlert({ unitId: id, id: alertId }));
  };
  const renderButtons = (el: AlertType) => {
    if (el.buttons) {
      return (
        <>
          <Flex gap="2" justifyContent="flex-end" style={{ flexWrap: "wrap" }}>
            {el.buttons?.map((button) => (
              <Alert.Action
                key={button.id}
                view="normal"
                onClick={() => processAlertAction(el, button)}
              >
                {button.text}
              </Alert.Action>
            ))}
          </Flex>
        </>
      );
    } else {
      return <></>;
    }
  };
  return (
    <>
      {alerts.map((el, index) => (
        <Col
          style={{
            padding: "5px 0 0 8px",
            whiteSpace: "pre-wrap",
          }}
          key={index}
          s="12"
          l="6"
        >
          <Alert
            style={{
              margin: "5px",
            }}
            key={index}
            layout="vertical"
            title={el.header}
            theme={getAlertTheme(el.type)}
            message={el.text}
            {...(el.is_hideable ? { onClose: () => handleClose(el.id) } : {})}
            actions={renderButtons(el)}
          />
        </Col>
      ))}
    </>
  );
};
