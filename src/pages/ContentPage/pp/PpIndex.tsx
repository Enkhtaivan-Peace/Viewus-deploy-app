import React, { useState, useEffect, FC } from "react";
import SearchInput from "components/searchInput/SearchInput";
import { CusText } from "components/ui/typography";
import { Responsive, WhiteLayer, Wrapper } from "styles/components";
import styled from "styled-components";
import usePPsa from "pages/PpSaPage/store/ppsaHook";
import { usePageContext } from "pages/pageCtx/PageContext";
import { useInputText } from "commons/ui/useUihook";
import PpList, { ListType } from "./PpList";
import { SearchKind } from "pages/PpSaPage/store/ppsaVo";

const SearchWrapper = styled.div`
  padding: 6px;
  border-top: 2px solid var(--default);
  border-bottom: 2px solid var(--default);
`;

const PpIndex = (): JSX.Element => {
  const { fetchPPsa, runSearch } = usePPsa();
  const { page, length, shouldUpdate } = usePageContext();
  const { inputTextValue } = useInputText("search");

  useEffect(() => {
    let url = `page${page}&length=${length}`;
    fetchPPsa(url);
  }, [inputTextValue]);

  return (
    <Responsive width="30%" mr>
      <Wrapper column padding="0px 5px 0">
        <WhiteLayer>
          <Wrapper padding="10px 0px">
            <CusText text="Pp list" font="bold" />
          </Wrapper>
          <SearchWrapper>
            <SearchInput
              searchKind={SearchKind.NORMAL}
              placeholder={"PP사 검색"}
              onSubmit={runSearch}
            />
          </SearchWrapper>
          <PpList type={ListType.NORMAL} />
        </WhiteLayer>
      </Wrapper>
    </Responsive>
  );
};

export default PpIndex;
