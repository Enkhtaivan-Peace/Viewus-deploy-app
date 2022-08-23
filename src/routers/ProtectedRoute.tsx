import MainLayout from "components/layouts/MainLayout";
import React, { FC, useMemo } from "react";
import { Navigate } from "react-router-dom";
import { LocalName } from "../store/storageVo";
import { getLocal } from "../commons/storage/storageHook";

interface ProtectedRouteProps {
  children: JSX.Element;
}

const ProtectedRoute: FC<ProtectedRouteProps> = ({ children }): JSX.Element => {
  const token = useMemo(async () => {
    await getLocal(LocalName.TOKEN);
  }, []);
  return <MainLayout>{children}</MainLayout>;
};

export default ProtectedRoute;
