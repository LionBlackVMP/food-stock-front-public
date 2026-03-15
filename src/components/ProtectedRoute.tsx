// import { useSelector } from "react-redux";
// import { Navigate } from "react-router-dom";
// import { RootState } from "@/redux/store";
import { JSX } from "react";

export const ProtectedRoute = ({ element }: { element: JSX.Element }) => {
  // const isAuthenticated = useSelector(
  //   (state: RootState) => state.auth.isLoggedIn,
  // );

  // if (!isAuthenticated) {
  //   return <Navigate to="/auth" />;
  // }

  return element;
};
