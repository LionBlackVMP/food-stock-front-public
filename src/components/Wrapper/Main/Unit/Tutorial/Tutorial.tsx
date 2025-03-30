import { useAppDispatch } from "@/hooks/hooks";
import { setActiveTab } from "@/redux/slices/tutorialSlice";
import { RootState } from "@/redux/store";
import {
  ArrowToggle,
  Button,
  CSSProperties,
  Col,
  Row,
  Tab,
  TabList,
  TabProvider,
} from "@gravity-ui/uikit";
import unitPage from "@/assets/imgs/unitPage.png";
import { FC } from "react";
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
  marginBottom: "16px",
  // padding: "0 24px",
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

export const Tutorial: FC = () => {
  const { activeTab, tabs } = useSelector((state: RootState) => state.tutorial);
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
              Я покажу тебе, как контролировать график поставок и ревизий, как
              контролировать остатки продуктов, ингредиентов на складе, стопы
              позиций по ингредиентам и продуктам, а также покажу где
              отслеживать различные ошибки ревизий и многое многое другое.
            </Col>
            <Col s="12" style={textStyle}>
              Погнали!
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
            <Col s="12" style={{ textAlign: "center", marginTop: "16px" }}>
              <img
                src={unitPage}
                alt="unitPage"
                style={{ maxWidth: "100%", borderRadius: "8px" }}
              />
            </Col>
          </>
        );
      case 2:
        return (
          <>
            <Col s="12" style={textStyle}>
              Отсюда же можно перейти на страницу <b>Поиска у соседей</b>, если
              нажать на кнопку <b>“У соседей”</b>.
            </Col>
            <Col s="12">
              <img
                src="путь_к_изображению_поиск_у_соседей"
                alt="Поиск у соседей"
              />
            </Col>
            <Col s="12" style={textStyle}>
              В один клик сразу видно у кого и в каком количестве есть
              интересующий нас продукт. Если нужного продукта у соседей нет,
              можно открыть таблицу альтернатив для покупки, чтобы узнать, что
              купить в магазине.
            </Col>
            <Col s="12">
              <img
                src="путь_к_изображению_альтернативы"
                alt="Таблица альтернатив"
              />
            </Col>
          </>
        );
      case 3:
        return (
          <>
            <Col s="12" style={textStyle}>
              Если нужно переключиться между подразделениями, это можно сделать
              в боковом меню слева.
            </Col>
            <Col s="12">
              <img src="путь_к_изображению_поиск_у_соседей" alt="unitSlides" />
            </Col>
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
            <Col s="12">
              <img
                src="путь_к_изображению_поиск_у_соседей"
                alt="clusterSearch"
              />
            </Col>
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
            <Col s="12">
              <img src="путь_к_изображению_поиск_у_соседей" alt="orderHelper" />
            </Col>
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
            <Col s="12">
              <img
                src="путь_к_изображению_поиск_у_соседей"
                alt="recentArrivals"
              />
            </Col>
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
            <Col s="12">
              <img
                src="путь_к_изображению_поиск_у_соседей"
                alt="stockOverview"
              />
            </Col>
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
            <Col s="12">
              <img src="путь_к_изображению_поиск_у_соседей" alt="revisions" />
            </Col>
          </>
        );
      case 9:
        return (
          <>
            <Col s="12" style={textStyle}>
              При нажатии на “Калькулятор заказа” у вас откроется стандартный
              калькулятор DODO IS.
            </Col>
            <Col s="12">
              <img
                src="путь_к_изображению_поиск_у_соседей"
                alt="dodoCalculator"
              />
            </Col>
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
            <Col s="12">
              <img
                src="путь_к_изображению_поиск_у_соседей"
                alt="revisionsDate"
              />
            </Col>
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
            <Col s="12">
              <img
                src="путь_к_изображению_поиск_у_соседей"
                alt="DeliverySchedule"
              />
            </Col>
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

            <Col s="12">
              <img
                src="путь_к_изображению_поиск_у_соседей"
                alt="RevisionSetup"
              />
            </Col>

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

        <Row space="0" style={{ minHeight: "300px" }}>
          <Col s="1">
            {+activeTab !== 0 && (
              <ArrowButton direction="left" onClick={handlePrev} />
            )}
          </Col>
          <Col s="10">
            <Row space="0" style={containerStyle}>
              {renderContent()}
            </Row>
          </Col>
          <Col s="1">
            {+activeTab !== 12 && (
              <ArrowButton direction="right" onClick={handleNext} />
            )}
          </Col>
        </Row>
      </div>
    </>
  );
};
