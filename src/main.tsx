import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { RouterProvider } from "react-router-dom";
// import { ToasterProvider } from "@gravity-ui/uikit";
// import { Toaster } from "@gravity-ui/uikit";
import { Roots } from "./components/Wrapper/Main/Roots";
import { store } from "./redux/store";

import "@gravity-ui/uikit/styles/fonts.css";
import "@gravity-ui/uikit/styles/styles.css";
import "./styles/globals.scss";

import "../custom.css";
// const toaster = new Toaster();

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement,
);
root.render(
  // <React.StrictMode>
  <Provider store={store}>
    {/* <ToasterProvider toaster={toaster}> */}
    <RouterProvider router={Roots} />
    {/* </ToasterProvider> */}
  </Provider>,
  // </React.StrictMode>,
);
