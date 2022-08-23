import React, { FC, useMemo } from "react";
import { LocalName } from "../store/storageVo";
import { getLocal } from "../commons/storage/storageHook";

interface LoginRouteProps {
  children: JSX.Element;
}

const LoginWrapper: FC<LoginRouteProps> = ({ children }) => {
  const token = useMemo(async () => {
    // temporary until token verification feature complete
    await getLocal(LocalName.TOKEN);
  }, []);
  return children;
};

export default LoginWrapper;
