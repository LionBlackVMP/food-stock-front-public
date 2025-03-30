import { useAppDispatch } from "@/hooks/hooks";
import { setActiveTab } from "@/redux/slices/tutorialSlice";
import { RootState } from "@/redux/store";
import {
  ArrowToggle,
  Button,
  CSSProperties,
  Col,
  Modal,
  Row,
  Tab,
  TabList,
  TabProvider,
} from "@gravity-ui/uikit";
import {
  clusterSearch,
  deliverySchedule,
  dodoCalculator,
  neighborSearchBtn,
  neighborSearchTable,
  orderHelper,
  recentArrivals,
  revisionSetup,
  revisions,
  revisionsDate,
  stockOverview,
  unitPage,
  unitSlides,
} from "@/assets/imgs/images";
import { FC, useState } from "react";
import { useSelector } from "react-redux";

const tabStyle: CSSProperties = {
  padding: "8px 12px",
  minWidth: "fit-content",
  textOverflow: "ellipsis",
  overflow: "hidden",
  whiteSpace: "nowrap",
  textAlign: "center",
};

const tabContainerStyle: CSSProperties = {
  flex: "1 1 auto",
  display: "flex",
  justifyContent: "center",
};

const tabListStyle: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "space-between",
  gap: "2px",
};

const textStyle = {
  margin: "0 15px",
  lineHeight: "1.6",
};

const containerStyle = {
  margin: "15px 0",
};

const arrowStyle = {
  height: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: 0,
};

const colImageStyle: CSSProperties = {
  textAlign: "center",
  marginBottom: "20px",
};

const imageStyle = {
  borderRadius: "8px",
  cursor: "pointer",
  width: "100%",
  marginTop: "30px",
  boxShadow: "0 5px 15px rgba(0, 0, 0, 0.7)",
};

const modalImageStyle = {
  width: "100%",
  height: "auto",
  borderRadius: "8px",
};

export const Tutorial: FC = () => {
  const { activeTab, tabs } = useSelector((state: RootState) => state.tutorial);
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useAppDispatch();

  const changeActiveTab = (value: string) => {
    dispatch(setActiveTab(value));
  };

  const ArrowButton = ({
    direction,
    onClick,
  }: {
    direction: "left" | "right";
    onClick: () => void;
  }) => (
    <Button view="flat" width="max" style={arrowStyle} onClick={onClick}>
      <ArrowToggle direction={direction} size={30} />
    </Button>
  );

  const renderContent = () => {
    switch (+activeTab) {
      case 0:
        return (
          <>
            <Col s="12" style={textStyle}>
              Приветствую, уважаемый пользователь! Хочу познакомить тебя с нашим
              сервисом Flow Control, задача которого упростить работу
              управлением пиццерией или множеством пиццерий.
            </Col>
            <Col s="12" style={textStyle}>
              Ты можешь выбрать удобный формат обучения — посмотреть короткое
              видео или ознакомиться с текстовыми инструкциями, просто нажимая
              на стрелочки.
            </Col>
            <Col s="12" style={textStyle}>
              Погнали!
            </Col>
            <Col
              s="12"
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
                height: "100%",
                margin: " 25px 0",
              }}
            >
              <iframe
                src="https://vkvideo.ru/video_ext.php?oid=-226191632&id=456239017&hash=e63ce1f340a954cc"
                width="800"
                height="450"
                allowFullScreen
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                style={{ border: "none" }}
              />
            </Col>
          </>
        );
      case 1:
        return (
          <>
            <Col s="12" style={textStyle}>
              И вот, вы оказались на странице подразделения. Здесь можно увидеть
              важную информацию о вашем складе:
            </Col>
            <Col s="12" style={textStyle}>
              <ul style={{ paddingLeft: "20px" }}>
                <li>
                  Важные уведомления, например, что нужно заказать поставку или
                  провести ревизию
                </li>
                <li>Какие продукты скоро закончатся</li>
                <li>Какие продукты находятся в стопе</li>
              </ul>
            </Col>
            <Col s="12" style={textStyle}>
              Везде присутствует информация о том, когда эти данные были
              обновлены в последний раз.
            </Col>
            <Col s="12" style={colImageStyle}>
              <img
                src={unitPage}
                alt="unitPage"
                style={{ ...imageStyle, maxWidth: "900px" }}
                onClick={() => setIsOpen(true)}
              />
            </Col>
            <Modal open={isOpen} onOpenChange={() => setIsOpen(false)}>
              <img src={unitPage} alt="unitPage" style={modalImageStyle} />
            </Modal>
          </>
        );
      case 2:
        return (
          <>
            <Col s="12" style={textStyle}>
              Отсюда же можно перейти на страницу <b>Поиска у соседей</b>, если
              нажать на кнопку <b>“У соседей”</b>.
            </Col>
            <Col s="12" style={colImageStyle}>
              <img
                src={neighborSearchBtn}
                alt="neighborSearchBtn"
                style={{ ...imageStyle, maxWidth: "500px" }}
                onClick={() => setIsOpen(true)}
              />
            </Col>
            <Modal open={isOpen} onOpenChange={() => setIsOpen(false)}>
              <img
                src={neighborSearchBtn}
                alt="neighborSearchBtn"
                style={modalImageStyle}
              />
            </Modal>
            <Col s="12" style={textStyle}>
              В один клик сразу видно у кого и в каком количестве есть
              интересующий нас продукт. Если нужного продукта у соседей нет,
              можно открыть таблицу альтернатив для покупки, чтобы узнать, что
              купить в магазине.
            </Col>
            <Col s="12" style={colImageStyle}>
              <img
                src={neighborSearchTable}
                alt="neighborSearchTable"
                style={{ ...imageStyle, maxWidth: "650px" }}
                onClick={() => setIsOpen(true)}
              />
            </Col>
            <Modal open={isOpen} onOpenChange={() => setIsOpen(false)}>
              <img
                src={neighborSearchTable}
                alt="neighborSearchTable"
                style={modalImageStyle}
              />
            </Modal>
          </>
        );
      case 3:
        return (
          <>
            <Col s="12" style={textStyle}>
              Если нужно переключиться между подразделениями, это можно сделать
              в боковом меню слева.
            </Col>
            <Col s="12" style={colImageStyle}>
              <img
                src={unitSlides}
                alt="unitSlides"
                style={{ ...imageStyle, maxWidth: "1100px" }}
                onClick={() => setIsOpen(true)}
              />
            </Col>
            <Modal open={isOpen} onOpenChange={() => setIsOpen(false)}>
              <img src={unitSlides} alt="unitSlides" style={modalImageStyle} />
            </Modal>
          </>
        );
      case 4:
        return (
          <>
            <Col s="12" style={textStyle}>
              Идём дальше и на очереди у нас Склад Сети. Этот функционал полезен
              для сетевых пиццерий для того чтобы быстро собрать данные по
              остатку продукта со всех точек.
            </Col>
            <Col s="12" style={colImageStyle}>
              <img
                src={clusterSearch}
                alt="clusterSearch"
                style={{ ...imageStyle, maxWidth: "1000px" }}
                onClick={() => setIsOpen(true)}
              />
            </Col>
            <Modal open={isOpen} onOpenChange={() => setIsOpen(false)}>
              <img
                src={clusterSearch}
                alt="clusterSearch"
                style={modalImageStyle}
              />
            </Modal>
          </>
        );
      case 5:
        return (
          <>
            <Col s="12" style={textStyle}>
              При заказе поставки, вы можете пользоваться помощником заказа
              поставки как заметками, где можете отмечать продукты, которые
              хотите заказать.
            </Col>
            <Col s="12" style={textStyle}>
              Здесь мы видим список, где находятся все продукты, которые
              закончатся в течение 3 дней и которые находятся в стоп-листе. При
              формировании заказа поставки просто отмечаем все необходимое, что
              хотите заказать, а в конце нажимаем учесть выбранное, для того,
              чтобы продукты исчезли из списка.
            </Col>
            <Col s="12" style={textStyle}>
              При обновлении страницы, все продукты вновь окажутся в списке.
            </Col>
            <Col s="12" style={textStyle}>
              Хочу отметить, что Помощник заказа поставки - это вспомогательный
              инструмент, не связанный с реальным оформлением бланка поставки.
            </Col>
            <Col s="12" style={colImageStyle}>
              <img
                src={orderHelper}
                alt="orderHelper"
                style={{ ...imageStyle, maxWidth: "500px" }}
                onClick={() => setIsOpen(true)}
              />
            </Col>
            <Modal open={isOpen} onOpenChange={() => setIsOpen(false)}>
              <img
                src={orderHelper}
                alt="orderHelper"
                style={modalImageStyle}
              />
            </Modal>
          </>
        );
      case 6:
        return (
          <>
            <Col s="12" style={textStyle}>
              Здесь отображаются последние поставки вашей пиццерии. При
              необходимости можно выбрать период, а также открыть саму поставку,
              чтобы посмотреть, что пришло.
            </Col>
            <Col s="12" style={colImageStyle}>
              <img
                src={recentArrivals}
                alt="recentArrivals"
                style={{ ...imageStyle, maxWidth: "750px" }}
                onClick={() => setIsOpen(true)}
              />
            </Col>
            <Modal open={isOpen} onOpenChange={() => setIsOpen(false)}>
              <img
                src={recentArrivals}
                alt="recentArrivals"
                style={modalImageStyle}
              />
            </Modal>
          </>
        );
      case 7:
        return (
          <>
            <Col s="12" style={textStyle}>
              Перед вами расширенный функционал складских остатков. Присутствует
              цветовая индикация и сортировка, также можно вручную исключить
              продукт со склада, если он физически отсутствует в пиццерии. Все
              это позволяет вовремя выявлять нехватку или излишки продуктов, а
              также оптимизирует работу с запасами, предотвращая ошибки в
              заказах.
            </Col>
            <Col s="12" style={colImageStyle}>
              <img
                src={stockOverview}
                alt="stockOverview"
                style={{ ...imageStyle, maxWidth: "900px" }}
                onClick={() => setIsOpen(true)}
              />
            </Col>
            <Modal open={isOpen} onOpenChange={() => setIsOpen(false)}>
              <img
                src={stockOverview}
                alt="stockOverview"
                style={modalImageStyle}
              />
            </Modal>
          </>
        );
      case 8:
        return (
          <>
            <Col s="12" style={textStyle}>
              Последние ревизии. Здесь мы видим все проведенные ревизии в вашей
              пиццерии. Для удобства также присутствует цветовая индикация.
            </Col>
            <Col s="12" style={textStyle}>
              Если ревизия отмечена желтым, значит ревизия либо не
              корректировалась, либо дата завершения ревизии слишком сильно
              отличается от даты редактирования.
            </Col>
            <Col s="12" style={textStyle}>
              Теперь вы можете контролировать своевременность и корректность
              ваших ревизий
            </Col>
            <Col s="12" style={colImageStyle}>
              <img
                src={revisions}
                alt="revisions"
                style={{ ...imageStyle, maxWidth: "500px" }}
                onClick={() => setIsOpen(true)}
              />
            </Col>
            <Modal open={isOpen} onOpenChange={() => setIsOpen(false)}>
              <img src={revisions} alt="revisions" style={modalImageStyle} />
            </Modal>
          </>
        );
      case 9:
        return (
          <>
            <Col s="12" style={textStyle}>
              При нажатии на “Калькулятор заказа” у вас откроется стандартный
              калькулятор DODO IS.
            </Col>
            <Col s="12" style={colImageStyle}>
              <img
                src={dodoCalculator}
                alt="dodoCalculator"
                style={{ ...imageStyle, maxWidth: "300px" }}
                onClick={() => setIsOpen(true)}
              />
            </Col>
            <Modal open={isOpen} onOpenChange={() => setIsOpen(false)}>
              <img
                src={dodoCalculator}
                alt="dodoCalculator"
                style={modalImageStyle}
              />
            </Modal>
          </>
        );
      case 10:
        return (
          <>
            <Col s="12" style={textStyle}>
              На этой странице вам нужно будет самим задать график поставок в
              вашей пиццерии, указать какие ревизии проводятся и оставить свой
              контакт, чтобы другие пиццерии могли с вами связаться.
            </Col>

            <Col s="12" style={textStyle}>
              Начнем с графика поставок. В этой таблице после внесения будут
              отображаться ваши поставщики. Можно добавить ненормированного и
              регулярного поставщика. Советую сделать это сразу после того, как
              дочитаете до конца.
            </Col>
            <Col s="12" style={colImageStyle}>
              <img
                src={revisionsDate}
                alt="revisionsDate"
                style={{ ...imageStyle, maxWidth: "900px" }}
                onClick={() => setIsOpen(true)}
              />
            </Col>
            <Modal open={isOpen} onOpenChange={() => setIsOpen(false)}>
              <img
                src={revisionsDate}
                alt="revisionsDate"
                style={modalImageStyle}
              />
            </Modal>
          </>
        );
      case 11:
        return (
          <>
            <Col s="12" style={textStyle}>
              При добавлении регулярного поставщика вам будут регулярно
              приходить уведомления о том, что необходимо заказать поставку
              этого поставщика. Они будут приходить заранее, чтобы вы точно не
              забыли это сделать.
            </Col>

            <Col s="12" style={textStyle}>
              В случае добавления ненормированного поставщика уведомление будет
              приходить как только будет заканчиваться продукт от этого
              поставщика.
            </Col>
            <Col s="12" style={textStyle}>
              Время до заказа поставки - выбираете то, которое вам нужно. Если
              поставка приходит в среду, а заказать ее нужно в понедельник -
              выбираете что заказать нужно за 2 дня до самой поставки.
            </Col>
            <Col s="12" style={colImageStyle}>
              <img
                src={deliverySchedule}
                alt="deliverySchedule"
                style={{ ...imageStyle, maxWidth: "900px" }}
                onClick={() => setIsOpen(true)}
              />
            </Col>
            <Modal open={isOpen} onOpenChange={() => setIsOpen(false)}>
              <img
                src={deliverySchedule}
                alt="deliverySchedule"
                style={modalImageStyle}
              />
            </Modal>
          </>
        );
      case 12:
        return (
          <>
            <Col s="12" style={textStyle}>
              Осталось отметить какие обязательные ревизии проводятся у вас в
              пиццерии и оставить актуальный контакт своей пиццерии, чтобы
              другие пиццерии могли с вами связаться в случае обмена сырьем.
            </Col>

            <Col s="12" style={colImageStyle}>
              <img
                src={revisionSetup}
                alt="revisionSetup"
                style={{ ...imageStyle, maxWidth: "550px" }}
                onClick={() => setIsOpen(true)}
              />
            </Col>
            <Modal open={isOpen} onOpenChange={() => setIsOpen(false)}>
              <img
                src={revisionSetup}
                alt="revisionSetup"
                style={modalImageStyle}
              />
            </Modal>

            <Col s="12" style={textStyle}>
              Уведомление для еженедельных ревизий будет приходить в 00:00 конца
              недели (Воскресенье).
            </Col>
            <Col s="12" style={textStyle}>
              Уведомление для ежемесячных ревизий будет приходить в 00:00
              последнего числа месяца.
            </Col>
          </>
        );
      case 13:
        return (
          <>
            <Col s="12" style={textStyle}>
              Поздравляем! Вы ознакомились с основными возможностями Flow
              Control.
            </Col>
            <Col s="12" style={textStyle}>
              Теперь вы готовы эффективно управлять поставками, ревизиями и
              остатками продуктов в вашей пиццерии.
            </Col>
            <Col s="12" style={textStyle}>
              Если у вас возникнут вопросы или предложения, вы всегда можете
              обратиться в поддержку через боковое меню. Мы постоянно улучшаем
              Flow Control и ценим ваш вклад!
            </Col>
            <Col s="12" style={textStyle}>
              Желаем вам успешного использования Flow Control!
            </Col>
          </>
        );
      default:
        return "";
    }
  };

  const handleNext = () => {
    const nextTab = +activeTab < tabs.length - 1 ? +activeTab + 1 : +activeTab;
    dispatch(setActiveTab(nextTab.toString()));
  };

  const handlePrev = () => {
    const prevTab = +activeTab > 0 ? +activeTab - 1 : +activeTab;
    dispatch(setActiveTab(prevTab.toString()));
  };

  return (
    <>
      <div>
        <Row space="0">
          <Col s="12">
            <TabProvider value={activeTab} onUpdate={changeActiveTab}>
              <TabList style={tabListStyle}>
                {tabs.map((tab, index) => (
                  <div key={index} style={tabContainerStyle}>
                    <Tab value={tab.value} style={tabStyle}>
                      {tab.label}
                    </Tab>
                  </div>
                ))}
              </TabList>
            </TabProvider>
          </Col>
        </Row>

        <Row space="0" style={{ minHeight: "680px" }}>
          <Col s="1">
            {+activeTab !== 0 && (
              <ArrowButton direction="left" onClick={handlePrev} />
            )}
          </Col>
          <Col />
          <Col s="8">
            <Row space="0" style={containerStyle}>
              {renderContent()}
            </Row>
          </Col>
          <Col />
          <Col s="1">
            {+activeTab !== 13 && (
              <ArrowButton direction="right" onClick={handleNext} />
            )}
          </Col>
        </Row>
      </div>
    </>
  );
};
