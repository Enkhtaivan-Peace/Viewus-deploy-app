import React, { FC } from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import MainLayout from "components/layouts/MainLayout";

interface LoginWrapper {
  children?: JSX.Element;
}
interface LoginRouteProps {
  children: JSX.Element;
}
const LoginWrapper: FC<LoginRouteProps> = ({ children }) => {
  const { isLogin } = useSelector((state: RootState) => state.auth);
  return isLogin ? <Navigate to="/" /> : children;
};

export default LoginWrapper;
