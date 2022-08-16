import React, {
  createContext,
  useState,
  useContext,
  FC,
  ReactNode,
} from "react";
import { IPageContext } from "./CtxVO";

interface PageProviderProps {
  children: ReactNode;
}

const defaultStates: IPageContext = {
  page: 0,
  length: 2,
};

const PageContext = createContext<IPageContext>(defaultStates);

const PageProvider: FC<PageProviderProps> = ({ children }) => {
  const [page, setPage] = useState<number>(0);
  const [length, updateLength] = useState<number>(2);
  const [shouldUpdate, updateShouldUpdate] = useState<boolean>(false);

  const setLength = (val: number) => {
    updateLength(prev => prev + val);
  };
  const setShouldUpdate = () => {
    updateShouldUpdate(prev => !prev);
  };
  return (
    <PageContext.Provider
      value={{
        page,
        setPage,
        length,
        setLength,
        shouldUpdate,
        setShouldUpdate,
      }}
    >
      {children}
    </PageContext.Provider>
  );
};

const usePageContext = () => {
  return useContext(PageContext);
};

export { PageContext, PageProvider, usePageContext };
