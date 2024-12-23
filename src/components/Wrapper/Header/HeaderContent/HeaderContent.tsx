import { RootState } from "@/redux/store";
import { Col, Row } from "@gravity-ui/uikit";
import { FC } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

export const HeaderContent: FC = () => {
  const { id } = useParams();
  const data = useSelector((state: RootState) => state.units.data);

  const unit = data.find((el) => el.id === id);

  const text: React.CSSProperties = {
    textAlign: "center",
  };
  const style = {
    alignItems: "center",
    flex: "1 1 auto",
  };

  return (
    <Row style={style} space="0">
      <Col style={text} s="12">
        {data.length === 0 ? (
          ""
        ) : (
          <h2>{unit ? unit.name : "Выберите подразделение"}</h2>
        )}
      </Col>
    </Row>
  );
};
