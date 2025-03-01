import { useEffect, useState } from "react";
import { Wrapper } from "./components/Wrapper";
import { Header } from "./components/Wrapper/Header/Header";
import { getAuth } from "./api/auth";
import { fetchUnits } from "./redux/slices/dashboardSlice";
import { useAppDispatch } from "./hooks/hooks";
import { setTheme } from "./redux/slices/wrapperSlice";
import { ErrorPage } from "./components/Wrapper/Main/ErrorPage";

const App = () => {
  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = useState(true);

  if (window.location.pathname === "/error") {
    return <ErrorPage />;
  }

  useEffect(() => {
    dispatch(fetchUnits());

    const getAuthRes = async () => {
      // try {
      const auth = await getAuth();
      const theme = auth?.data?.color_mode ? "light" : "dark";
      dispatch(setTheme(theme));
      setIsLoading(false);
      // } catch (error) {
      //   console.error(error);
      // } finally {
      //   setIsLoading(false);
      // }
    };

    getAuthRes();
  }, [dispatch]);

  if (isLoading) {
    return <div></div>; // или можно вернуть <Loader />, если есть компонент загрузки
  }

  return (
    <Wrapper>
      <Header />
    </Wrapper>
  );
};

export default App;
