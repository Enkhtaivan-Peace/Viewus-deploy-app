import React, { FC, useState } from "react";
import { usePageContext } from "pages/pageCtx/PageContext";
import { IResPPsa } from "pages/PpSaPage/store/ppsaVo";
import PpItem from "./PpItem";
import { ListType } from "./PpList";
import usePPsa from "pages/PpSaPage/store/ppsaHook";
import ErrorView from "../ErrorView";
import { Item, Wrapper } from "styles/components";

interface IRenderDataList {
  data: any;
  listType: any;
}
const RenderDataList: FC<IRenderDataList> = ({
  data,
  listType,
}): JSX.Element => {
  const { setCheckedList } = usePageContext();
  const [activeId, setActiveId] = useState<number>(0);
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
    <ErrorView mt={-60} />
  );
};

interface IDisplayPpList {
  listType: string;
}
const DisplayPpList: FC<IDisplayPpList> = ({ listType }): JSX.Element => {
  const { pplist, ppSwitchedList } = usePPsa();

  const renderSwitchedList = (data: any): JSX.Element => {
    return data?.length === 0 ? (
      <RenderDataList data={pplist} listType={listType} />
    ) : (
      <RenderDataList data={data} listType={listType} />
    );
  };
  const renderNormalList = (data: any): JSX.Element => {
    return <RenderDataList data={data} listType={listType} />;
  };
  return (
    <div style={{ height: "inherit" }}>
      {listType === ListType.SWITCHED
        ? renderSwitchedList(ppSwitchedList)
        : renderNormalList(pplist)}
    </div>
  );
};

export default DisplayPpList;
