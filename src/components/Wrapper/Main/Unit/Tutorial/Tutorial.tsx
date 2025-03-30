import { useAppDispatch } from "@/hooks/hooks";
import { setActiveTab } from "@/redux/slices/tutorialSlice";
import { RootState } from "@/redux/store";
import {
  CSSProperties,
  Col,
  Container,
  Row,
  Tab,
  TabList,
  TabProvider,
} from "@gravity-ui/uikit";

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

export const Tutorial: FC = () => {
  const { activeTab, tabs } = useSelector((state: RootState) => state.tutorial);
  const dispatch = useAppDispatch();

  const changeActiveTab = (value: string) => {
    dispatch(setActiveTab(value));
  };

  const renderContent = () => {
    switch (+activeTab) {
      case 0:
        return (
          <Container style={{ marginTop: "16px" }}>
            <Col style={textStyle}>
              Приветствую, уважаемый пользователь! Хочу познакомить тебя с нашим
              сервисом Flow Control, задача которого упростить работу
              управлением пиццерией или множеством пиццерий.
            </Col>
            <Col style={textStyle}>
              Я покажу тебе, как контролировать график поставок и ревизий, как
              контролировать остатки продуктов, ингредиентов на складе, стопы
              позиций по ингредиентам и продуктам, а также покажу где
              отслеживать различные ошибки ревизий и многое многое другое.
            </Col>
            <Col style={textStyle}>Погнали!</Col>
          </Container>
        );
      case 1:
        return (
          <Container style={{ marginTop: "16px" }}>
            <Col style={textStyle}>
              И вот, вы оказались на странице подразделения. Здесь можно увидеть
              важную информацию о вашем складе:
            </Col>
            <Col style={textStyle}>
              <ul style={{ paddingLeft: "20px" }}>
                <li>
                  Важные уведомления, например, что нужно заказать поставку или
                  провести ревизию
                </li>
                <li>Какие продукты скоро закончатся</li>
                <li>Какие продукты находятся в стопе</li>
              </ul>
            </Col>
            <Col style={textStyle}>
              Везде присутствует информация о том, когда эти данные были
              обновлены в последний раз.
            </Col>
            <Col style={{ textAlign: "center", marginTop: "16px" }}>
              <img
                src="путь_к_изображению"
                alt="unitPage"
                style={{ maxWidth: "100%", borderRadius: "8px" }}
              />
            </Col>
          </Container>
        );
      case 2:
        return (
          <Container style={{ marginTop: "16px" }}>
            <Col style={textStyle}>
              Отсюда же можно перейти на страницу <b>Поиска у соседей</b>, если
              нажать на кнопку <b>“У соседей”</b>.
            </Col>
            <Col>
              <img
                src="путь_к_изображению_поиск_у_соседей"
                alt="Поиск у соседей"
              />
            </Col>
            <Col style={textStyle}>
              В один клик сразу видно у кого и в каком количестве есть
              интересующий нас продукт. Если нужного продукта у соседей нет,
              можно открыть таблицу альтернатив для покупки, чтобы узнать, что
              купить в магазине.
            </Col>
            <Col>
              <img
                src="путь_к_изображению_альтернативы"
                alt="Таблица альтернатив"
              />
            </Col>
          </Container>
        );
      case 3:
        return (
          <Container style={{ marginTop: "16px" }}>
            <Col style={textStyle}>
              Если нужно переключиться между подразделениями, это можно сделать
              в боковом меню слева.
            </Col>
            <Col>
              <img src="путь_к_изображению_поиск_у_соседей" alt="unitSlides" />
            </Col>
          </Container>
        );
      case 4:
        return (
          <Container style={{ marginTop: "16px" }}>
            <Col style={textStyle}>
              Идём дальше и на очереди у нас Склад Сети. Этот функционал полезен
              для сетевых пиццерий для того чтобы быстро собрать данные по
              остатку продукта со всех точек.
            </Col>
            <Col>
              <img
                src="путь_к_изображению_поиск_у_соседей"
                alt="clusterSearch"
              />
            </Col>
          </Container>
        );
      case 5:
        return (
          <Container style={{ marginTop: "16px" }}>
            <Col style={textStyle}>
              При заказе поставки, вы можете пользоваться помощником заказа
              поставки как заметками, где можете отмечать продукты, которые
              хотите заказать.
            </Col>
            <Col style={textStyle}>
              Здесь мы видим список, где находятся все продукты, которые
              закончатся в течение 3 дней и которые находятся в стоп-листе. При
              формировании заказа поставки просто отмечаем все необходимое, что
              хотите заказать, а в конце нажимаем учесть выбранное, для того,
              чтобы продукты исчезли из списка.
            </Col>
            <Col style={textStyle}>
              При обновлении страницы, все продукты вновь окажутся в списке.
            </Col>
            <Col style={textStyle}>
              Хочу отметить, что Помощник заказа поставки - это вспомогательный
              инструмент, не связанный с реальным оформлением бланка поставки.
            </Col>
            <Col>
              <img src="путь_к_изображению_поиск_у_соседей" alt="orderHelper" />
            </Col>
          </Container>
        );
      case 6:
        return (
          <Container style={{ marginTop: "16px" }}>
            <Col style={textStyle}>
              Здесь отображаются последние поставки вашей пиццерии. При
              необходимости можно выбрать период, а также открыть саму поставку,
              чтобы посмотреть, что пришло.
            </Col>
            <Col>
              <img
                src="путь_к_изображению_поиск_у_соседей"
                alt="recentArrivals"
              />
            </Col>
          </Container>
        );
      case 7:
        return (
          <Container style={{ marginTop: "16px" }}>
            <Col style={textStyle}>
              Перед вами расширенный функционал складских остатков. Присутствует
              цветовая индикация и сортировка, также можно вручную исключить
              продукт со склада, если он физически отсутствует в пиццерии. Все
              это позволяет вовремя выявлять нехватку или излишки продуктов, а
              также оптимизирует работу с запасами, предотвращая ошибки в
              заказах.
            </Col>
            <Col>
              <img
                src="путь_к_изображению_поиск_у_соседей"
                alt="stockOverview"
              />
            </Col>
          </Container>
        );
      case 8:
        return (
          <Container style={{ marginTop: "16px" }}>
            <Col style={textStyle}>
              Последние ревизии. Здесь мы видим все проведенные ревизии в вашей
              пиццерии. Для удобства также присутствует цветовая индикация.
            </Col>
            <Col style={textStyle}>
              Если ревизия отмечена желтым, значит ревизия либо не
              корректировалась, либо дата завершения ревизии слишком сильно
              отличается от даты редактирования.
            </Col>
            <Col style={textStyle}>
              Теперь вы можете контролировать своевременность и корректность
              ваших ревизий
            </Col>
            <Col>
              <img src="путь_к_изображению_поиск_у_соседей" alt="revisions" />
            </Col>
          </Container>
        );
      case 9:
        return (
          <Container style={{ marginTop: "16px" }}>
            <Col style={textStyle}>
              При нажатии на “Калькулятор заказа” у вас откроется стандартный
              калькулятор DODO IS.
            </Col>
            <Col>
              <img
                src="путь_к_изображению_поиск_у_соседей"
                alt="dodoCalculator"
              />
            </Col>
          </Container>
        );
      case 10:
        return (
          <Container style={{ marginTop: "16px" }}>
            <Col style={textStyle}>
              На этой странице вам нужно будет самим задать график поставок в
              вашей пиццерии, указать какие ревизии проводятся и оставить свой
              контакт, чтобы другие пиццерии могли с вами связаться.
            </Col>

            <Col style={textStyle}>
              Начнем с графика поставок. В этой таблице после внесения будут
              отображаться ваши поставщики. Можно добавить ненормированного и
              регулярного поставщика. Советую сделать это сразу после того, как
              дочитаете до конца.
            </Col>
            <Col>
              <img
                src="путь_к_изображению_поиск_у_соседей"
                alt="revisionsDate"
              />
            </Col>
          </Container>
        );
      case 11:
        return (
          <Container style={{ marginTop: "16px" }}>
            <Col style={textStyle}>
              При добавлении регулярного поставщика вам будут регулярно
              приходить уведомления о том, что необходимо заказать поставку
              этого поставщика. Они будут приходить заранее, чтобы вы точно не
              забыли это сделать.
            </Col>

            <Col style={textStyle}>
              В случае добавления ненормированного поставщика уведомление будет
              приходить как только будет заканчиваться продукт от этого
              поставщика.
            </Col>
            <Col style={textStyle}>
              Время до заказа поставки - выбираете то, которое вам нужно. Если
              поставка приходит в среду, а заказать ее нужно в понедельник -
              выбираете что заказать нужно за 2 дня до самой поставки.
            </Col>
            <Col>
              <img
                src="путь_к_изображению_поиск_у_соседей"
                alt="DeliverySchedule"
              />
            </Col>
          </Container>
        );
      case 12:
        return (
          <Container style={{ marginTop: "16px" }}>
            <Col style={textStyle}>
              Осталось отметить какие обязательные ревизии проводятся у вас в
              пиццерии и оставить актуальный контакт своей пиццерии, чтобы
              другие пиццерии могли с вами связаться в случае обмена сырьем.
            </Col>

            <Col>
              <img
                src="путь_к_изображению_поиск_у_соседей"
                alt="RevisionSetup"
              />
            </Col>

            <Col style={textStyle}>
              Уведомление для еженедельных ревизий будет приходить в 00:00 конца
              недели (Воскресенье).
            </Col>
            <Col style={textStyle}>
              Уведомление для ежемесячных ревизий будет приходить в 00:00
              последнего числа месяца.
            </Col>
          </Container>
        );
      default:
        return "";
    }
  };

  return (
    <>
      <div style={{ minHeight: "500px" }}>
        {" "}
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
        <Row space="0">
          <Col>{renderContent()}</Col>
        </Row>
      </div>
    </>
  );
};
