import { RootState } from "@/redux/store";
import {
  CSSProperties,
  Col,
  Row,
  Tab,
  TabList,
  TabProvider,
} from "@gravity-ui/uikit";
import { FC, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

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

const text: CSSProperties = {
  textAlign: "left",
  marginLeft: "20px",
};
const title: CSSProperties = {
  textAlign: "left",
};
const style = {
  alignItems: "left",
  flex: "1 1 auto",
};

export const HeaderContent: FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const data = useSelector((state: RootState) => state.units.data);
  const unit = data.find((el) => el.id === id);

  const getPageUrl = () => {
    const url = window.location.href;
    const regex = new RegExp(`/unit/${id}/([^/]+)`);
    return url.match(regex)?.[1] ?? "";
  };

  const [activeTab, setActiveTab] = useState(getPageUrl());

  const tabs = [
    {
      label: "Страница подразделения",
      route: "/",
      value: "",
    },
    {
      label: "Склад сети",
      route: "/clustersearch",
      value: "clustersearch",
    },
    {
      label: "Помощник заказа поставки",
      route: "/orderhelper",
      value: "orderhelper",
    },
    {
      label: "Последние приходы",
      route: "/recentarrivals",
      value: "recentarrivals",
    },
    {
      label: "Складские остатки",
      route: "/stockoverview",
      value: "stockoverview",
    },
    {
      label: "Последние ревизии",
      route: "/revisions",
      value: "revisions",
    },
    {
      label: "Калькулятор заказа",
      value: "calculator",
      blank:
        "https://officemanager.dodopizza.ru/OfficeManager/StockDeliveryCalculation",
    },
    {
      label: "График поставок и ревизий",
      route: "/settings",
      value: "settings",
    },
  ];

  const neRabotayushajaParasha2 = (value: string) => {
    setActiveTab(value);

    const tab = tabs.find((el) => el.value === value);

    if (tab?.route) {
      navigate(`/unit/${id}${tab.route}`);
    } else if (tab?.blank) {
      window.open(tab.blank, "_blank");
    }
  };

  return (
    <Row style={style} space="0">
      <Col style={text} s="12">
        {unit ? (
          <>
            <h2 style={title}>{unit.name}</h2>
            <TabProvider value={activeTab} onUpdate={neRabotayushajaParasha2}>
              <TabList style={tabListStyle}>
                {tabs.map((tab) => (
                  <div style={tabContainerStyle} key={tab.value}>
                    <Tab value={tab.value} style={tabStyle}>
                      {tab.label}
                    </Tab>
                  </div>
                ))}
              </TabList>
            </TabProvider>
          </>
        ) : (
          <h2>Выберите подразделение</h2>
        )}
      </Col>
    </Row>
  );
};
