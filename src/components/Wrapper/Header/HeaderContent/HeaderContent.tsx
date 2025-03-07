import { RootState } from "@/redux/store";
import { setActiveTab } from "@/redux/slices/headerSlice"; // Импортируем экшен
import {
  CSSProperties,
  Col,
  Row,
  Tab,
  TabList,
  TabProvider,
} from "@gravity-ui/uikit";
import { FC, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { getPageUrl } from "@/hooks/hooks";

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
  const dispatch = useDispatch();
  const { activeTab, tabs } = useSelector((state: RootState) => state.header);
  const data = useSelector((state: RootState) => state.units.data);

  const unit = data.find((el) => el.id === id);

  useEffect(() => {
    if (id) dispatch(setActiveTab(getPageUrl(id)));
  }, [dispatch, id]);

  const changeActiveTab = (value: string) => {
    dispatch(setActiveTab(value));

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
            <TabProvider value={activeTab} onUpdate={changeActiveTab}>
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
