import MainLayout from "components/layouts/MainLayout";
import React, { ReactNode, FC } from "react";
import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
  children: JSX.Element;
}
const ProtectedRoute: FC<ProtectedRouteProps> = ({ children }) => {
  const token = true;
  return token ? <MainLayout>{children}</MainLayout> : <Navigate to="/login" />;
};

export default ProtectedRoute;
