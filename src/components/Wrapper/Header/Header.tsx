import { FC, useEffect, useRef, useState } from "react";
import {
  ArrowRightFromSquare,
  BookOpen,
  Bulb,
  Dots9,
  LifeRing,
  LogoTelegram,
  Moon,
  StarFill,
  Sun,
} from "@gravity-ui/icons";
import { Card, Container, Loader, Modal } from "@gravity-ui/uikit";
import AnreraMarketIcon from "@/assets/icons/anreraMarket.svg?react";
import Flow from "@/assets/icons/flow.svg?react";
import "./Header.scss";

import { AsideHeader, FooterItem, MenuItem } from "@gravity-ui/navigation";
import { Link, Outlet } from "react-router-dom";
import { HeaderContent } from "./HeaderContent";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { updateThemeOnServer } from "@/redux/slices/wrapperSlice";
import { useAppDispatch } from "@/hooks/hooks";
import Cookies from "js-cookie";
import { toggleTutorial } from "@/redux/slices/tutorialSlice";

enum Panel {
  Components = "components",
}

interface HeaderProps {
  multipleTooltip?: boolean;
  initialCompact?: boolean;
}
const style = {
  height: "35px",
  display: "flex",
  alignItems: "center",
  padding: "10px",
  border: "1px solid rgba(54, 54, 54, 0.4)",
  borderRadius: 0,
};

const linkStyle = {
  textDecoration: "none",
  color: "inherit",
};

const descriptionStyle = {
  display: "flex",
  justifyContent: "space-between",
  width: "100%",
};

export const Header: FC<HeaderProps> = ({
  multipleTooltip = false,
  initialCompact = false,
}) => {
  const { theme } = useSelector((state: RootState) => state.wrapper);
  const { data } = useSelector((state: RootState) => state.units);
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isLoggedIn,
  );

  const dispatch = useAppDispatch();
  const ref = useRef<HTMLDivElement>(null);
  const [visiblePanel, setVisiblePanel] = useState<Panel>();
  const [compact, setCompact] = useState(initialCompact);
  const [feedback, setFeedback] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const isDark = theme === "dark";
  const [menuItems] = useState<MenuItem[]>([
    {
      id: "components",
      title: "Подразделения",
      icon: Dots9,
      current: visiblePanel === Panel.Components,
      onItemClick: () => {
        setVisiblePanel((prevPanel) =>
          prevPanel === Panel.Components ? undefined : Panel.Components,
        );
      },
    },
    {
      id: "divider1",
      title: "Разделитель",
      type: "divider",
    },
    {
      id: "anreraMarket",
      title: "Anrera Маркет",
      icon: AnreraMarketIcon,
      current: false,
      onItemClick: () => {
        window.open("https://market.anrera.ru", "_blank");
      },
    },
    {
      id: "serviceSupport",
      title: "Поддержка сервиса",
      icon: LifeRing,
      current: false,
      onItemClick: () => {
        window.open("https://t.me/anrera_clients_bot", "_blank");
      },
    },
    {
      id: "telegramLink1",
      title: "Предложить идею",
      icon: Bulb,
      current: false,
      onItemClick: () => {
        window.open("https://t.me/anrera_dodo", "_blank");
      },
    },
    {
      id: "telegramLink3",
      title: "Telegram канал",
      icon: LogoTelegram,
      current: false,
      onItemClick: () => {
        window.open("https://t.me/anrera_dodo", "_blank");
      },
    },
    {
      id: "feedback",
      title: "Оценить приложение",
      icon: StarFill,
      current: false,
      onItemClick: () => setFeedback(true),
    },
  ]);
  const subheaderItems = [
    {
      item: {
        id: "theme-toggle",
        title: "Сменить тему",
        icon: isDark ? Sun : Moon,
        current: false,
        onItemClick: () => {
          const newTheme = isDark ? "light" : "dark";
          dispatch(updateThemeOnServer(newTheme));
        },
      },
    },
  ];

  const getTheme = (count: number) => {
    if (count === 0) return "success";
    if (count > 0 && count <= 10) return "warning";
    if (count > 10) return "danger";
    return;
  };

  const handleCardClick = () => {
    setVisiblePanel(undefined);
  };

  const handleLogout = () => {
    Cookies.remove("auth");
    window.location.reload();
  };

  useEffect(() => {
    if (feedback) {
      setFormLoading(true);

      const f = "externalFormStarterCallback";
      const script = document.createElement("script");

      (window as any)[f] = (h: any) => {
        const el = document.getElementById("formHolder");
        if (el) h.bind(el);
        setFormLoading(false);
      };

      script.type = "text/javascript";
      script.async = true;
      script.src = `https://pyrus.com/js/externalformstarter?jsonp=${f}&id=2315125`;

      document.head.appendChild(script);

      return () => {
        document.head.removeChild(script);
        delete (window as any)[f];
      };
    }
  }, [feedback]);

  return (
    <div className="aside-header-showcase">
      {visiblePanel === Panel.Components && <div className="dark-overlay" />}
      <AsideHeader
        ref={ref}
        logo={{
          icon: Flow,
          text: "Flow Control",
          href: "/",
        }}
        renderContent={() => (
          <>
            <header className="header">
              <HeaderContent />
            </header>
            <main className="container">
              <Container>
                <Outlet />
                <div>
                  {feedback && (
                    <Modal
                      open={feedback}
                      onOpenChange={(isOpen) => setFeedback(isOpen)}
                    >
                      {formLoading && (
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "center",
                            padding: "20px",
                          }}
                        >
                          <Loader size="l" />
                        </div>
                      )}
                      <div id="formHolder" data-width="720px" />
                    </Modal>
                  )}
                </div>
              </Container>
            </main>
          </>
        )}
        subheaderItems={subheaderItems}
        headerDecoration
        menuItems={menuItems}
        compact={compact}
        multipleTooltip={multipleTooltip}
        panelItems={[
          {
            id: "components",
            content: (
              <div className="components-panel">
                <h4 style={{ marginLeft: "10px" }}>Список подразделений</h4>
                {data.map((el: any) => (
                  <Link
                    to={`/unit/${el.id}`}
                    style={linkStyle}
                    key={el.id}
                    onClick={handleCardClick}
                  >
                    <Card
                      style={style}
                      view="filled"
                      theme={getTheme(+el.stops_count)}
                      size="l"
                    >
                      <div style={descriptionStyle}>
                        <div>{el.name}</div>
                        <div>В стопе: {el.stops_count}</div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            ),
            visible: visiblePanel === Panel.Components,
          },
        ]}
        renderFooter={() =>
          isAuthenticated ? (
            <>
              <FooterItem
                compact
                item={{
                  id: "instruction",
                  title: "Инструкция",
                  icon: BookOpen,
                  onItemClick: () => dispatch(toggleTutorial(true)),
                }}
              />
              <FooterItem
                compact
                item={{
                  id: "logout",
                  title: "Выход из системы",
                  icon: ArrowRightFromSquare,
                  onItemClick: handleLogout,
                }}
              />
            </>
          ) : null
        }
        onClosePanel={() => setVisiblePanel(undefined)}
        onChangeCompact={(v) => setCompact(v)}
      />
    </div>
  );
};
//ArrowRightToSquare
