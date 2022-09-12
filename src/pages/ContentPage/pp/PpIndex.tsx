import React, { useEffect, FC } from "react";
import SearchInput from "components/searchInput/SearchInput";
import { CusText } from "components/ui/typography";
import { Responsive, WhiteLayer, Wrapper } from "styles/components";
import styled from "styled-components";
import usePPsa from "pages/PpSaPage/store/ppsaHook";
import { usePageContext } from "pages/pageCtx/PageContext";
import { useInputText } from "commons/ui/useUihook";
import PpList from "./PpList";
import { SearchKind } from "pages/PpSaPage/store/ppsaVo";
import { FontFamilyKIND, ListType } from "components/ComponentsType";

const SearchWrapper = styled.div`
  padding: 0px 0 10px;
  border-bottom: 5px solid var(--default);
`;
const PpIndex: FC = (): JSX.Element => {
  const { fetchPPsa, runSearch } = usePPsa();
  const { page, length } = usePageContext();
  const { inputTextValue } = useInputText("search");

  useEffect(() => {
    let url = `page${page}&length=${length}`;
    fetchPPsa(url);
  }, [inputTextValue]);

  return (
    <Responsive width="40%" mr>
      <Wrapper column>
        <WhiteLayer>
          <Wrapper padding="10px">
            <Wrapper borderB padding="0 0 10px 0">
              <CusText text="PP 목록" font={FontFamilyKIND.EXTRABOLD} />
            </Wrapper>
          </Wrapper>
          <SearchWrapper>
            <SearchInput
              searchKind={SearchKind.NORMAL}
              placeholder={"PP사 검색"}
              onSubmit={runSearch}
              styleType={ListType.NORMAL}
            />
          </SearchWrapper>
          <PpList type={ListType.NORMAL} />
        </WhiteLayer>
      </Wrapper>
    </Responsive>
  );
};

export default React.memo(PpIndex);
