import React, { FC, useMemo } from "react";
import { ListType } from "components/ComponentsType";
import SearchInput, { SearchType } from "components/searchInput/SearchInput";
import usePPsa from "pages/PpSaPage/store/ppsaHook";
import { SearchKind } from "pages/PpSaPage/store/ppsaVo";
import PanelHeader from "../Panel2/PanelHeader";
import useContent from "../store/contentHook";

interface IPpHeader {
  title?: string;
  listType: string;
  handlerFunction?: () => Promise<void>;
}
const PpHeader: FC<IPpHeader> = ({
  title,
  listType,
  handlerFunction,
}): JSX.Element => {
  const { runSearch } = usePPsa();
  const { clearPanel2 } = useContent();

  const checkSearchKind = useMemo(() => {
    if (listType === SearchKind.SWITCHED) {
      return SearchKind.SWITCHED;
    }
    if (listType === SearchKind.SINGLECLICKED) {
      return SearchKind.SINGLECLICKED;
    }
    return SearchKind.NORMAL;
  }, [listType]);

  if (listType === ListType.SWITCHED || listType === ListType.SINGLECLICKED) {
    return (
      <>
        <PanelHeader
          title={title!}
          buttons={[
            { text: "닫기", onClick: clearPanel2 },
            { text: "적용하기", onClick: handlerFunction },
          ]}
        />
        <SearchInput
          searchKind={checkSearchKind}
          shape={SearchType.Round}
          onSubmit={runSearch}
          styleType={listType}
        />
      </>
    );
  }
  return <></>;
};

export default React.memo(PpHeader);
