import React, { FC, useCallback, useState } from "react";
import { usePageContext } from "pages/pageCtx/PageContext";
import { IResPPsa } from "pages/PpSaPage/store/ppsaVo";
import PpItem from "./PpItem";
import { ListType } from "components/ComponentsType";
import usePPsa from "pages/PpSaPage/store/ppsaHook";
import ErrorView from "../ErrorView";
import { PanelContainer } from "styles/components";

interface IRenderDataList {
  data: IResPPsa[];
  listType: string;
}
const RenderDataList: FC<IRenderDataList> = ({
  data,
  listType,
}): JSX.Element => {
  const { setCheckedList } = usePageContext();
  const [activeId, setActiveId] = useState<number>(0);

  function checkPPCount(item: IResPPsa) {
    return item.binded_pp_count > 0;
  }

  const filteredDataList = useCallback(
    (listType: string): IResPPsa[] => {
      if (listType === ListType.SINGLECLICKED) {
        const filteredList = data?.length > 0 && data.filter(checkPPCount);
        return filteredList as IResPPsa[];
      }
      return data;
    },
    [data, listType]
  );
  const realDataList = filteredDataList(listType);

  return (
    <>
      {realDataList?.length > 0 ? (
        realDataList?.map((item: IResPPsa, idx: number) => (
          <PpItem
            key={idx}
            isSelected={activeId === item.id}
            clickActiveId={setActiveId}
            handleChecked={setCheckedList}
            {...item}
            listId={idx + 1}
            listType={listType}
          />
        ))
      ) : (
        <ErrorView first text="등록된 정보가 없습니다." />
      )}
    </>
  );
};

interface IDisplayPpList {
  listType: string;
}
const DisplayPpList: FC<IDisplayPpList> = ({ listType }): JSX.Element => {
  const { ppSwitchedList, pplist } = usePPsa();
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
    <PanelContainer first>
      {listType === ListType.SWITCHED
        ? renderSwitchedList(ppSwitchedList)
        : renderNormalList(pplist)}
    </PanelContainer>
  );
};

export default React.memo(DisplayPpList);
