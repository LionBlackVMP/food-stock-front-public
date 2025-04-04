import { FC } from "react";
import { Button, Col, Container, Row } from "@gravity-ui/uikit";
import { useLocation } from "react-router-dom";
import { Region } from "../Auth/Region";

export const ErrorPage: FC = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const paramValue = queryParams.get("text");
  const rowStyle: React.CSSProperties = {
    justifyContent: "center",
    alignItems: "center",
    height: "80vh",
  };

  const textStyle: React.CSSProperties = {
    margin: "30px 0",
    textAlign: "center",
    fontSize: 20,
    fontWeight: 700,
    wordWrap: "break-word",
    overflowWrap: "break-word",
    maxWidth: "100%",
  };

  return (
    <Container maxWidth="l">
      <Row style={rowStyle} space="2">
        <Col />
        <Col s="11">
          <Col s="12" style={textStyle}>
            {paramValue}
          </Col>
          <Col s="12">
            <Row
              space="0"
              style={{ justifyContent: "center", marginBottom: 20 }}
            >
              <Button
                view="outlined-action"
                size="xl"
                onClick={() =>
                  window.open("https://t.me/anrera_clients_bot", "_blank")
                }
              >
                Поддержка сервиса
              </Button>
            </Row>
          </Col>
          <Container maxWidth="s">
            <Region />
          </Container>
        </Col>
        <Col />
      </Row>
    </Container>
  );
};
