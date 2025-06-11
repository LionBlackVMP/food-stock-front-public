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

const App = () => {
  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = useState(true);

  if (window.location.pathname === "/error") {
    return <ErrorPage />;
  }

  useEffect(() => {
    dispatch(fetchUnits());

    const getAuthRes = async () => {
      const auth = await getAuth();
      const theme = auth?.data?.color_mode ? "light" : "dark";
      const endedBeginning = auth?.data?.ended_beginning;

      dispatch(setTheme(theme));
      dispatch(setEndedTutorial(endedBeginning));
      setIsLoading(false);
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
