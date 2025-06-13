import { useAppDispatch } from "@/hooks/hooks";
import { toggleModal } from "@/redux/slices/modalSlices/welcomeSlice";
import { RootState } from "@/redux/store";
import { Col, Modal, Row } from "@gravity-ui/uikit";
import { FC } from "react";
import { useSelector } from "react-redux";

export const Welcome: FC = () => {
  const dispatch = useAppDispatch();
  const { OsState, isOpen } = useSelector((state: RootState) => state.welcome);

  const renderContent = () => {
    if (OsState === 0)
      return (
        <Col>
          Добро пожаловать в наш интерфейс. Мы очень рады, что Вы решили
          присоединиться к использованию нашего продукта. Мы будем очень рады,
          если Вы оставите нам обратную связь, когда воспользуетесь нашим
          инструментом. Вы всегда можете это сделать по кнопке в меню
        </Col>
      );
    if (OsState === 2)
      return (
        <Col>
          Мы заметили, что Вы воспользовались нашим интерфейсом, и мы в лице
          разработчиков были бы очень признательны, если бы Вы оставили нам
          комментарии, что было бы хорошо добавить или убрать. Благодаря вашей
          обратной связи, наш продукт становится лучше и эффективнее для Вас!
        </Col>
      );
  };
  return (
    <Modal open={isOpen} onOpenChange={() => dispatch(toggleModal(false))}>
      <Row
        space="2"
        style={{
          maxWidth: "700px",
          overflowY: "auto",
          overflowX: "hidden",
        }}
      >
        {renderContent()}
      </Row>
    </Modal>
  );
};
