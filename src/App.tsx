import { useEffect, useState } from "react";
import { Wrapper } from "./components/Wrapper";
import { Header } from "./components/Wrapper/Header/Header";
import { getAuth } from "./api/auth";
import { fetchUnits } from "./redux/slices/dashboardSlice";
import { useAppDispatch } from "./hooks/hooks";
import { setTheme } from "./redux/slices/wrapperSlice";
import { ErrorPage } from "./components/Wrapper/Main/ErrorPage";
import { setEndedTutorial } from "./redux/slices/modalSlices/tutorialSlice";
import { Loader } from "@gravity-ui/uikit";
import { setOsState } from "./redux/slices/modalSlices/welcomeSlice";
import { setLoginStatus } from "./redux/slices/authSlice";

const App = () => {
  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = useState(true);

  if (window.location.pathname === "/error") {
    return <ErrorPage />;
  }

  useEffect(() => {
    dispatch(fetchUnits());

    const getAuthRes = async () => {
      try {
        const auth = await getAuth();

        const {
          color_mode: colorMode = false,
          ended_beginning: endedBeginning = false,
          os_state: osState = 1,
        } = auth?.data || {};
        const theme = colorMode ? "light" : "dark";

        dispatch(setTheme(theme));
        dispatch(setOsState(osState));
        dispatch(setEndedTutorial(endedBeginning));
        if (auth.data && auth.status !== 401) dispatch(setLoginStatus(true));
      } finally {
        setIsLoading(false);
      }
    };

    getAuthRes();
  }, []);

  if (isLoading) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Loader size="l" />
      </div>
    );
  }

  return (
    <Wrapper>
      <Header />
    </Wrapper>
  );
};

export default App;
