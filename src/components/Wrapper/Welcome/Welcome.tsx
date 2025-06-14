import { useAppDispatch } from "@/hooks/hooks";
import {
  changeOsState,
  toggleModal,
} from "@/redux/slices/modalSlices/welcomeSlice";
import { RootState } from "@/redux/store";
import { Button, Col, Icon, Modal, Row } from "@gravity-ui/uikit";
import { FC } from "react";
import { useSelector } from "react-redux";
import { Xmark } from "@gravity-ui/icons";
export const Welcome: FC = () => {
  const dispatch = useAppDispatch();
  const { OsState, isOpen } = useSelector((state: RootState) => state.welcome);

  const renderContent = () => {
    if (OsState === 0)
      return (
        <Col>
          Добро пожаловать в наш интерфейс. Мы очень рады, что Вы решили
          присоединиться к использованию нашего продукта. Так же будем
          благодарны, если Вы оставите нам обратную связь, когда воспользуетесь
          нашим инструментом. Вы всегда можете это сделать по кнопке в боковом
          меню "Оценить приложение".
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

  const closeModal = () => {
    dispatch(toggleModal(false));
    dispatch(changeOsState(OsState));
  };
  return (
    <Modal open={isOpen} onOpenChange={() => dispatch(toggleModal(false))}>
      <div>
        <Row space="2">
          <Col style={{ textAlign: "right" }}>
            <Button view="flat" size="l" onClick={() => closeModal()}>
              <Icon data={Xmark} size={14} />
            </Button>
          </Col>
        </Row>
      </div>
      <div
        style={{
          padding: "0 0 30px 0 ",
        }}
      >
        <Row
          space="2"
          style={{
            maxWidth: "700px",
            overflowY: "auto",
            overflowX: "hidden",
          }}
        >
          <Col s="1" />
          {renderContent()}
          <Col s="1" />
        </Row>
      </div>
    </Modal>
  );
};
