import React, { FC, useState } from "react";
import { usePageContext } from "pages/pageCtx/PageContext";
import { IResPPsa } from "pages/PpSaPage/store/ppsaVo";
import PpItem from "./PpItem";
import { ListType } from "./PpList";
import usePPsa from "pages/PpSaPage/store/ppsaHook";

interface IDisplayPpList {
  listType: string;
}
const DisplayPpList: FC<IDisplayPpList> = ({ listType }): JSX.Element => {
  const [activeId, setActiveId] = useState<number>(0);
  const { setCheckedList } = usePageContext();
  const { pplist, ppSwitchedList } = usePPsa();

  const renderSwitchedList = (data: any): JSX.Element => {
    console.log("switchedList: ", data);
    return data?.length > 0 ? (
      data?.map((item: IResPPsa, idx: number) => (
        <PpItem
          key={idx}
          activeId={activeId}
          clickActiveId={setActiveId}
          handleChecked={setCheckedList}
          {...item}
          listId={idx + 1}
          listType={listType}
        />
      ))
    ) : (
      <div>no match records for search!</div>
    );
  };
  const renderNormalList = (data: any): JSX.Element => {
    console.log("normalList: ", data);
    return data?.length > 0 ? (
      data?.map((item: IResPPsa, idx: number) => (
        <PpItem
          key={idx}
          activeId={activeId}
          clickActiveId={setActiveId}
          handleChecked={setCheckedList}
          {...item}
          listId={idx + 1}
          listType={listType}
        />
      ))
    ) : (
      <div>no match records for search!</div>
    );
  };
  return (
    <>
      {listType === ListType.SWITCHED
        ? renderSwitchedList(ppSwitchedList)
        : renderNormalList(pplist)}
    </>
  );
};

export default DisplayPpList;
