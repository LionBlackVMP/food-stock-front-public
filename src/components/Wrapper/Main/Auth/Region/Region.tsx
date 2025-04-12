import { FC } from "react";
import { Button, Card, Col, Row } from "@gravity-ui/uikit";
import { BACKEND_URL } from "@/../consts";
declare const BASE_URL: string;

export const Region: FC = () => {
  const textStyle: React.CSSProperties = {
    padding: "30px 0",
    textAlign: "center",
    fontSize: 18,
    fontWeight: 500,
  };

  const style: React.CSSProperties = {
    minHeight: "120px",
  };

  const handleRedirect = (url: string) => {
    window.location.href = url;
  };

  return (
    <Card style={style} view="outlined" size="l">
      <Row space="2">
        <Col />
        <Col s="10" style={textStyle}>
          <Row space="5">
            <Col s="12">Выберите ваш регион</Col>
            <Col s="12" />
            <Col s="6" m="6">
              <Button
                view="outlined-action"
                width="max"
                size="xl"
                onClick={() =>
                  handleRedirect(`${BASE_URL}/${BACKEND_URL}/enter/io`)
                }
              >
                СНГ
              </Button>
            </Col>

            <Col s="6" m="6">
              <Button
                view="outlined-action"
                width="max"
                size="xl"
                onClick={() =>
                  handleRedirect(`${BASE_URL}/${BACKEND_URL}/enter/io`)
                }
              >
                Другие страны
              </Button>
            </Col>
          </Row>
        </Col>

        <Col />
      </Row>
    </Card>
  );
};
