import { useAppDispatch } from "@/hooks/hooks";
import { setActiveTab } from "@/redux/slices/modalSlices/tutorialSlice";
import { RootState } from "@/redux/store";
import {
  ArrowToggle,
  Button,
  CSSProperties,
  Col,
  List,
  Modal,
  Row,
} from "@gravity-ui/uikit";
import {
  clusterSearch,
  deliverySchedule,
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

const textStyle = {
  lineHeight: "1.6",
  marginBottom: "14px",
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

interface TabListComponentProps {
  activeTab: string;
  changeActiveTab: (value: string) => void;
  tabs: { value: string; label: string }[];
}

const TabListComponent: FC<TabListComponentProps> = ({
  activeTab,
  changeActiveTab,
  tabs,
}) => {
  return (
    <List
      items={tabs}
      renderItem={(tab) => (
        <div
          onClick={() => changeActiveTab(tab.value)}
          style={{
            padding: "8px 25px",
            cursor: "pointer",
          }}
        >
          {tab.label}
        </div>
      )}
      virtualized={false}
      filterable={false}
      itemHeight={40}
      onItemClick={(item) => changeActiveTab(item.value)}
      selectedItemIndex={tabs.findIndex((tab) => tab.value === activeTab)}
    />
  );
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
              Добро пожаловать в обучающий курс по Flow Control. Здесь вы можете
              ознакомиться с возможностями сервиса, его функциями и как этим
              всем управлять. Мы подготовили для вас обучающий краткий гайд на 6
              минут, если вам важно очень быстро погрузиться в основные механики
              сервиса. А также подробные инструкции, к которым вы можете
              вернуться в любое удобное для вас время.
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
                src="https://vk.com/video_ext.php?oid=-226191632&id=456239018&hd=2&hash=2e7b6efb643f1529"
                width="853"
                height="480"
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture; screen-wake-lock;"
                style={{ border: "none" }}
                allowFullScreen
              ></iframe>
            </Col>
          </>
        );
      case 1:
        return (
          <>
            <Col s="12" style={textStyle}>
              Страница подразделений является главным центром управления учетом
              пиццерии. Здесь вы можете получить следующую информацию:
            </Col>
            <Col s="12" style={textStyle}>
              <ul style={{ paddingLeft: "20px" }}>
                <li>
                  Уведомления. Показываем все проблемы со складом, все
                  предстоящие поставки и ревизии, а также ряд других важных
                  уведомлений. По наличию уведомлений, вы можете понять что
                  пошло не так с учетом конкретной пиццерии.
                </li>
                <li>
                  Блок: Скоро закончится. Показываем все ингредиенты, которые
                  закончатся менее чем через 3 дня по расчетам Dodo IS. Чем
                  ближе срок, тем краснее будет уведомление. Мы сразу показываем
                  сколько осталось самого сырья и сколько осталось дней. Это
                  крайне важно для общего контроля за складом.
                </li>
                <li>
                  Блок: Продукты в стопе. Показываем все ингредиенты и напитки,
                  которые уже стоят в стопе, за исключением ингредиентов,
                  которые стоят в стопе по причине "Вывод из меню".
                </li>
              </ul>
            </Col>
            <Col s="12" style={textStyle}>
              Каждый из блоков оснащен функцией поиска у соседей, но не каждый
              продукт можно начать искать у соседей, это связано с рядом
              технических причин. Помимо этого, для вашего спокойствия за
              достоверность данных, мы сообщаем, когда в последний раз эти
              данные были получены из Dodo IS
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
              Функционал Склад сети создан для больших сетей, которым важно
              контролировать общее состояние склада всех пиццерий сразу, а не
              только в радиусе 30 км, как сделано в функционале поиска у
              соседей. Раздел выгружает нынешний склад всех пиццерий сразу в
              нынешний момент времени.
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
              Раздел позволяет вам открыть нынешние состояние остатков, где
              учитываются все ингредиенты, которые скоро закончатся и уже
              находятся в стоп листе пиццерии. Данный функционал будет полезен
              как заметки того, что вы все учли при заказе очередной поставки.
            </Col>

            <Col s="12" style={textStyle}>
              Во время заказа поставки, откройте этот раздел и ставьте галочки
              на те ингредиенты, которые вы точно заказали в нужном вам объеме,
              после, вы можете нажать кнопку "Учесть выбранное", чтобы исключить
              эти позиции из заметок.
            </Col>
            <Col s="12" style={textStyle}>
              Важно отметить, что при обновлении страницы данные будут сброшены.
              Помощник заказа никак не влияет на процесс заказа поставок, это
              вспомогательный инструмент учета.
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
              Раздел позволяет контролировать системность проведения ревизий и
              их даты изменения. Сервис автоматически подсветит необычные
              ревизии, где корректировка вообще не проводилась, либо проводилась
              слишком поздно после ее завершения.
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
              Ваш основной раздел настройки, который нужно заполнять в первую
              очередь после запуска сервиса. Чтобы сервис работал на полную
              мощность, вам потребуется заполнить график ваших поставок,
              настройки ревизий и контактный номер телефона для ваших соседей,
              на случай, если потребуется помочь кому-то с ингредиентами.
            </Col>

            <Col s="12" style={textStyle}>
              График поставок сделан довольно гибко. На данный момент, вы можете
              завести регулярного поставщика (например: Восток-Запад), или
              ненормированного, когда ингредиент требуется заказать только
              тогда, когда он заканчивается. Наш сервис автоматически
              контролирует момент с завершением остатков и сообщает через
              уведомление, что пришло время заказать нужную поставку или принять
              ее.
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
      case 10:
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
      case 11:
        return (
          <>
            <Col s="12" style={textStyle}>
              Осталось отметить какие обязательные ревизии проводятся у вас в
              пиццерии и оставить актуальный контакт своей пиццерии, чтобы
              другие пиццерии могли с вами связаться в случае обмена сырьем.
            </Col>
            <Col s="12" style={textStyle}>
              Уведомление для еженедельных ревизий будет приходить в 00:00 конца
              недели (Воскресенье).
            </Col>
            <Col s="12" style={textStyle}>
              Уведомление для ежемесячных ревизий будет приходить в 00:00
              последнего числа месяца.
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
          </>
        );
      case 12:
        return (
          <>
            <Col s="12" style={textStyle}>
              В случае, если у вас остались вопросы касательно функционала Flow
              Control, вы всегда можете обратиться в нашу поддержку, где мы с
              радостью ответим на ваши вопросы и предложения.
            </Col>
            <Col s="12" style={textStyle}>
              <Row space="5">
                <Col />
                <Col s="12" l="6" xxl="4" style={{ marginTop: "20px" }}>
                  <Button
                    width="max"
                    view="outlined-action"
                    size="l"
                    onClick={() => {
                      window.open("https://t.me/anrera_clients_bot", "_blank");
                    }}
                  >
                    Поддержка сервиса
                  </Button>
                </Col>
                <Col />
              </Row>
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
          <Col s="12" style={{ margin: "20px 10px" }}>
            <h3 style={{ margin: "0", paddingLeft: "15px" }}>
              {tabs[+activeTab].label}
            </h3>
          </Col>
        </Row>

        <Row
          space="0"
          style={{
            height: "850px",
            maxWidth: "1400px",
            overflowY: "auto",
            overflowX: "hidden",
          }}
        >
          <Col s="3" l="2" style={{ display: "flex" }}>
            <TabListComponent
              activeTab={activeTab}
              changeActiveTab={changeActiveTab}
              tabs={tabs}
            />
          </Col>
          <Col s="1">
            {+activeTab !== 0 && (
              <ArrowButton direction="left" onClick={handlePrev} />
            )}
          </Col>
          <Col s="7" l="8">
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
