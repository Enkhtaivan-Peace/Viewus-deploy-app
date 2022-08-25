import React, { FC, useMemo } from "react";
import { ListType } from "./PpList";
import SearchInput, { SearchType } from "components/searchInput/SearchInput";
import usePPsa from "pages/PpSaPage/store/ppsaHook";
import { SearchKind } from "pages/PpSaPage/store/ppsaVo";
import PanelHeader from "../Panel2/PanelHeader";
import useContent from "../store/contentHook";
import { usePageContext } from "../../pageCtx/PageContext";

interface IPpHeader {
  title?: string;
  listType: string;
}
const PpHeader: FC<IPpHeader> = ({ title, listType }): JSX.Element => {
  const { runSearch } = usePPsa();
  const { clearPanel2, switchedListToPPList } = useContent();

  const checkSearchKind = useMemo(() => {
    if (listType === SearchKind.SWITCHED) {
      return SearchKind.SWITCHED;
    }
    if (listType === SearchKind.SINGLECLICKED) {
      return SearchKind.SINGLECLICKED;
    }
    return SearchKind.NORMAL;
  }, [listType]);

  const handleImportPP = () => {
    console.log("avoid prettier err");
  };

  if (listType === ListType.SWITCHED || listType === ListType.SINGLECLICKED) {
    return (
      <>
        <PanelHeader
          title={title!}
          buttons={[
            { text: "닫기", onClick: clearPanel2 },
            { text: "적용하기", onClick: switchedListToPPList },
          ]}
        />
        <SearchInput
          searchKind={checkSearchKind}
          shape={SearchType.Round}
          onSubmit={runSearch}
        />
      </>
    );
  }
  return <></>;
};

export default PpHeader;
