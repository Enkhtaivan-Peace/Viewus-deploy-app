import { IResPPsa } from "pages/PpSaPage/store/ppsaVo";
import React, {
  createContext,
  useState,
  useContext,
  FC,
  ReactNode,
} from "react";
import { IPageContext, ICheckedItem } from "./CtxVO";

interface PageProviderProps {
  children: ReactNode;
}

const defaultStates: IPageContext = {
  page: 0,
  length: 30,
};

const PageContext = createContext<IPageContext>(defaultStates);

const PageProvider: FC<PageProviderProps> = ({ children }) => {
  const [page, setPage] = useState<number>(0);
  const [length, updateLength] = useState<number>(30);
  const [customerLength, updateCustomerLength] = useState<number>(18);
  const [shouldUpdate, updateShouldUpdate] = useState<boolean>(false);
  const [checkedList, updateCheckedList] = useState<ICheckedItem[]>([]);

  const setLength = (val: number) => {
    updateLength(prev => prev + val);
  };
  const setCustomerLength = (val: number) => {
    updateCustomerLength(prev => prev + val);
  };
  const setShouldUpdate = () => {
    updateShouldUpdate(prev => !prev);
  };

  const setCheckedList = (checkedItem: any): void => {
    updateCheckedList((current: ICheckedItem[]): ICheckedItem[] => {
      const item: ICheckedItem = current.find(
        el => el.id === checkedItem.id
      ) as ICheckedItem;
      if (item) {
        return current.filter(el => el.id !== checkedItem.id);
      }
      return [...current, checkedItem];
    });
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
        checkedList,
        setCheckedList,
        customerLength,
        setCustomerLength,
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
