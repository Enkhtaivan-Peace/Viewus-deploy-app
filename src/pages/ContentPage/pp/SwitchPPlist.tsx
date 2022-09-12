import usePPsa from "pages/PpSaPage/store/ppsaHook";
import React, { FC, useState } from "react";
import { Wrapper } from "styles/components";
import PpHeader from "./PpHeader";
import useContent from "../store/contentHook";
import { ListType } from "components/ComponentsType";
import SwitchPPItem from "./SwitchPPItem";
import ErrorView from "../ErrorView";
interface IRenderList {
  data: any;
}
const RenderList: FC<IRenderList> = ({ data }): JSX.Element => {
  const [activeId, setActiveId] = useState<number>(0);
  return (
    <Wrapper column padding="5px">
      {data && data.length > 0 ? (
        data.map((pp: any, idx: number) => (
          <SwitchPPItem
            key={"switch-item" + idx}
            pp={pp}
            activeId={activeId}
            clickActiveId={setActiveId}
          />
        ))
      ) : (
        <ErrorView last text="등록된 정보가 없습니다." />
      )}
    </Wrapper>
  );
};

const SwitchPPlist = () => {
  const { fetchPPsa, pplist, ppSwitchedList } = usePPsa();
  const { switchChange, switchedListToPPList, clearPanel2 } = useContent();
  const handlerTo = async () => {
    switchedListToPPList();
    clearPanel2();
  };
  // useEffect(() => {
  //   fetchPPsa(`page=0&length=30`);
  // }, []);
  const renderSwitchedList = (data: any): JSX.Element => {
    return data?.length === 0 ? (
      <RenderList data={pplist} />
    ) : (
      <RenderList data={data} />
    );
  };

  return (
    <Wrapper
      column
      overflow="auto"
      heightScreen
      padding="0 0 1rem 0"
      minus={41}
    >
      <PpHeader
        title="PP사 추가하기"
        listType={ListType.SWITCHED}
        handlerFunction={handlerTo}
      />
      {renderSwitchedList(ppSwitchedList)}
    </Wrapper>
  );
};

export default React.memo(SwitchPPlist);
