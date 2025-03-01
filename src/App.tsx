import { useEffect } from "react";
import { Wrapper } from "./components/Wrapper";
import { Header } from "./components/Wrapper/Header/Header";
import { getAuth } from "./api/auth";
import { fetchUnits } from "./redux/slices/dashboardSlice";
import { useAppDispatch } from "./hooks/hooks";
import { setTheme } from "./redux/slices/wrapperSlice";
import { ErrorPage } from "./components/Wrapper/Main/ErrorPage";

const App = () => {
  const dispatch = useAppDispatch();

  if (window.location.pathname === "/error") {
    return <ErrorPage />;
  }

  useEffect(() => {
    dispatch(fetchUnits());

    const getAuthRes = async () => {
      const auth = await getAuth();

      const theme = auth?.data?.color_mode ? "light" : "dark";
      dispatch(setTheme(theme));
    };

    getAuthRes();
  }, [dispatch]);

  return (
    <Wrapper>
      <Header />
    </Wrapper>
  );
};

export default App;
