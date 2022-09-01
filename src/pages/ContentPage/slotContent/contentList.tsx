import React, { useCallback, useEffect, useRef } from "react";
import SearchInput, { SearchType } from "components/searchInput/SearchInput";
import { Position, Wrapper } from "styles/components";
import useContent from "../store/contentHook";
import ContentItem, {
  ContentType,
} from "../../../components/content/contentItem";
import Button from "../../../components/ui/Button";
import List from "../../../components/ui/List";
import SelectBox from "../../../components/ui/SelectBox";
import usePPsa from "../../PpSaPage/store/ppsaHook";
import PanelHeader from "../Panel2/PanelHeader";
import { SearchKind } from "pages/PpSaPage/store/ppsaVo";
import { PpSlotBody1 } from "../style";
import {
  ButtonColor,
  ButtonShape,
  ButtonSize,
  ButtonType,
  ListType,
} from "../../../components/ComponentsType";

const ContentList = () => {
  const { searchContentList, selectedSlot, allContentList } = useContent();
  const searchTextRef = useRef<string>();
  const ppIDRef = useRef<string>();
  const { pplist, fetchPPsa } = usePPsa();

  const searchContents = useCallback(async () => {
    if (ppIDRef.current === undefined) {
      const res = await searchContentList(
        selectedSlot?.slot_id,
        searchTextRef.current
      );
    } else {
      const res = await searchContentList(
        selectedSlot?.slot_id,
        searchTextRef.current,
        ppIDRef.current
      );
    }
  }, [selectedSlot]);

  useEffect(() => {
    searchContents();
    fetchPPsa(`page=0&length=30`);
  }, [searchContents]);

  const onSearchText = (searchText?: string) => {
    searchTextRef.current = searchText;
    searchContents();
  };

  const onSelectPP = (e: any) => {
    ppIDRef.current = e.target.value;
    searchContents();
  };

  return (
    <PpSlotBody1>
      <PanelHeader>
        <Wrapper margin="10px">
          <SelectBox
            listDropStyle
            dropStyle
            data={pplist}
            isClear={false}
            valueId={"id"}
            displayId={"name"}
            selectType={"id"}
            placeholder={"전체 콘텐츠 목록"}
            onChange={onSelectPP}
          />
        </Wrapper>
      </PanelHeader>
      <Wrapper>
        <Position widthFull yAxis="space-between">
          <SearchInput
            searchKind={SearchKind.NORMAL}
            placeholder={"콘텐츠 검색"}
            shape={SearchType.Round}
            onSubmit={onSearchText}
            styleType={ListType.SWITCHED}
          />
          <Button
            kinds={ButtonType.NORMAL}
            btnSize={ButtonSize.CONTENT}
            btnShape={ButtonShape.Round}
            color={ButtonColor.SUCCESS}
            text="동기화"
            onClick={searchContents}
          />
        </Position>
      </Wrapper>
      <Wrapper column padding="10px 0 20px">
        {allContentList && allContentList?.length > 0 ? (
          allContentList?.map((item, idx: number) => {
            return (
              <ContentItem
                key={"content" + idx}
                index={idx + 1}
                state={ContentType.Share}
                {...item}
              />
            );
          })
        ) : (
          <List />
        )}
      </Wrapper>
    </PpSlotBody1>
  );
};

export default ContentList;
