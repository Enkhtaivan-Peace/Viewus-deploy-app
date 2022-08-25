import React, { useCallback, useEffect, useRef, useState } from "react";
import SearchInput, { SearchType } from "components/searchInput/SearchInput";
import { Wrapper } from "styles/components";
import useContent from "../store/contentHook";
import ContentItem, {
  ContentType,
} from "../../../components/content/contentItem";
import {
  ButtonColor,
  ButtonShape,
  ButtonSize,
  ButtonType,
} from "../../../components/ComponentsType";
import Button from "../../../components/ui/Button";
import List from "../../../components/ui/List";
import SelectBox from "../../../components/ui/SelectBox";
import styled from "styled-components";
import usePPsa from "../../PpSaPage/store/ppsaHook";
import PanelHeader from "../Panel2/PanelHeader";
import { SearchKind } from "pages/PpSaPage/store/ppsaVo";
import { PpSlotBody1 } from "../style";

const SearchWrapper = styled.div`
  display: flex;
  flex-direction: row;
  padding: 5px 11px 5px 10px;
  justify-content: space-between;
`;

const ContentList = () => {
  const { searchContentList, selectedSlot, allContentList } = useContent();
  const searchTextRef = useRef<string>();
  const ppIDRef = useRef<string>();
  const { pplist, fetchPPsa } = usePPsa();

  const searchContents = useCallback(async () => {
    const res = await searchContentList(
      selectedSlot?.slot_id,
      searchTextRef.current,
      ppIDRef.current
    );
  }, [selectedSlot]);

  useEffect(() => {
    searchContents();
    fetchPPsa(`page=0&length=30`);
  }, [searchContents]);

  const onSearchText = (searchText?: string) => {
    console.log("onSearchText", searchText);
    searchTextRef.current = searchText;
    searchContents();
  };

  const onSelectPP = (e: any) => {
    console.log("onSelectPP", e);
    ppIDRef.current = e.target.value;
    searchContents();
  };

  return (
    <PpSlotBody1>
      <PanelHeader>
        <SelectBox
          // dropStyle2
          dropStyle
          data={pplist}
          valueId={"id"}
          displayId={"name"}
          selectType={"id"}
          placeholder={"전체 콘텐츠 목록"}
          onChange={onSelectPP}
        />
      </PanelHeader>
      <SearchWrapper>
        <Wrapper width="80%">
          <SearchInput
            searchKind={SearchKind.NORMAL}
            placeholder={"콘텐츠 검색"}
            shape={SearchType.Round}
            onSubmit={onSearchText}
            small
          />
        </Wrapper>
        <Button
          kinds={ButtonType.NORMAL}
          btnSize={ButtonSize.CONTENT}
          btnShape={ButtonShape.Round}
          color={ButtonColor.SUCCESS}
          text="동기화"
          onClick={searchContents}
        />
      </SearchWrapper>
      <Wrapper column padding="10px 0 20px">
        {allContentList && allContentList?.length > 0 ? (
          allContentList?.map((item, idx: number) => (
            <ContentItem
              key={"content" + idx}
              index={idx + 1}
              state={ContentType.Share}
              {...item}
            />
          ))
        ) : (
          <List />
        )}
      </Wrapper>
    </PpSlotBody1>
  );
};

export default ContentList;
