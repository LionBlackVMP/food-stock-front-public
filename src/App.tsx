import { useEffect, useState } from "react";
import { Wrapper } from "./components/Wrapper";
import { Header } from "./components/Wrapper/Header/Header";
import { getAuth } from "./api/auth";
import { fetchUnits } from "./redux/slices/dashboardSlice";
import { useAppDispatch } from "./hooks/hooks";

const App = () => {
  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    dispatch(fetchUnits());

    const getAuthRes = async () => {
      await getAuth();
      setIsLoading(false);
    };
    getAuthRes();
  }, []);

  if (isLoading) return <div></div>;

  return (
    <Wrapper>
      <Header />
    </Wrapper>
  );
};

export default App;
