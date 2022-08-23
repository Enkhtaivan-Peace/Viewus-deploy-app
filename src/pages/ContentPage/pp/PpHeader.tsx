import React, { FC } from "react";
import { CusText } from "components/ui/typography";
import Button from "components/ui/Button";
import { ButtonType, ButtonSize, ButtonColor } from "components/ComponentsType";
import styled from "styled-components";
import { Position } from "styles/components";
import { ListType } from "./PpList";
import SearchInput, { SearchType } from "components/searchInput/SearchInput";
import usePPsa from "pages/PpSaPage/store/ppsaHook";
import { SearchKind } from "pages/PpSaPage/store/ppsaVo";

const PpAddHeader = styled.div`
  padding: 0 0 10px 0;
`;
interface IPpHeader {
  title?: string;
  listType: string;
}
const PpHeader: FC<IPpHeader> = ({ title, listType }): JSX.Element => {
  const { runSearch } = usePPsa();
  const checkSearchKind = (listType: string): string => {
    if (listType === SearchKind.SWITCHED) {
      return SearchKind.SWITCHED;
    }
    if (listType === SearchKind.SINGLECLICKED) {
      return SearchKind.SINGLECLICKED;
    }
    return SearchKind.NORMAL;
  };
  if (listType === ListType.SWITCHED) {
    return (
      <>
        <PpAddHeader>
          <Position yAxis="space-between">
            <CusText text={title!} />
            <Position gap="5px">
              <Button
                text="Хаах"
                thin
                kinds={ButtonType.BORDER}
                btnSize={ButtonSize.CONTENT}
                color={ButtonColor.DARK}
              />
              <Button
                text="Хадгалах"
                thin
                kinds={ButtonType.BORDER}
                btnSize={ButtonSize.CONTENT}
                color={ButtonColor.DARK}
              />
            </Position>
          </Position>
        </PpAddHeader>
        <SearchInput
          searchKind={checkSearchKind(listType)}
          shape={SearchType.Round}
          onSubmit={runSearch}
        />
      </>
    );
  }
  return <></>;
};

export default PpHeader;
