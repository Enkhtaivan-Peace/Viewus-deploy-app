import MainLayout from "components/layouts/MainLayout";
import React, { FC, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import useAuth from "pages/login/store/authHook";

interface ProtectedRouteProps {
  children: JSX.Element;
}

const ProtectedRoute: FC<ProtectedRouteProps> = ({ children }): JSX.Element => {
  const { isLogin, token } = useSelector((state: RootState) => state.auth);
  // const { isLogin } = useAuth();
  useEffect(() => {
    console.log("token: ", token);
    console.log("loginstate: ", isLogin);
  }, [token, isLogin]);

  const exampletoken = true; // login болтол түр зуурдаа байжийг
  return exampletoken ? (
    <MainLayout>{children}</MainLayout>
  ) : (
    <Navigate to="/login" />
  );
};

export default ProtectedRoute;
