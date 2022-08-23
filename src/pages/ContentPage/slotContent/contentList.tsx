import React, { useEffect, useState } from "react";
import SearchInput, { SearchType } from "components/searchInput/SearchInput";
import { ButtonGroup, Position, Title, Wrapper } from "styles/components";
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
import { UiSelectBox } from "../../../components/ui/SelectBox";
import PanelHeader from "../Panel2/PanelHeader";
import { Divider, PpSlotBody } from "../style";
import styled from "styled-components";
import { SearchKind } from "pages/PpSaPage/store/ppsaVo";

const SearchWrapper = styled.div`
  display: flex;
  flex-direction: row;
  padding: 5px 11px 5px 10px;
  justify-content: space-between;
`;

interface ContentListProps {
  slot_id?: number | string;
  slot_name?: number | string;
}

const ContentList = ({ slot_id, slot_name }: ContentListProps) => {
  const { slotContentList, getSlotContentList, searchSlotContentList } =
    useContent();
  const [type, setType] = useState<ContentType.View | ContentType.Share>(
    ContentType.View
  );

  useEffect(() => {
    getSlotContentList(301);
  }, []);

  const searchContents = (searchText?: string) => {
    searchSlotContentList(301, searchText);
  };

  const close = () => {};

  const edit = () => {
    setType(ContentType.Share);
  };

  return (
    <PpSlotBody>
      {type === ContentType.View ? (
        <PanelHeader
          title={`${slot_name} 유통 목록`}
          buttons={[
            { text: "닫기", onClick: close },
            { text: "편집하기", onClick: edit },
          ]}
        />
      ) : (
        <>
          <UiSelectBox
            dropStyle2
            dropStyle
            data={["1시간", "2시간", "3시간"]}
            id={""}
          />
          <Divider />
          <SearchWrapper>
            <Wrapper width="80%">
              <SearchInput
                searchKind={SearchKind.NORMAL}
                placeholder={"콘텐츠 검색"}
                shape={SearchType.Round}
                onSubmit={searchContents}
              />
            </Wrapper>
            <Button
              kinds={ButtonType.NORMAL}
              btnSize={ButtonSize.CONTENT}
              btnShape={ButtonShape.Round}
              color={ButtonColor.SUCCESS}
              text="동기화"
              onClick={edit}
            />
          </SearchWrapper>
        </>
      )}
      <Wrapper column padding="10px 0 20px">
        {slotContentList && slotContentList?.length > 0 ? (
          slotContentList?.map((item, idx: number) => (
            <ContentItem
              key={"content" + idx}
              index={idx + 1}
              state={type}
              {...item}
            />
          ))
        ) : (
          <List />
        )}
      </Wrapper>
    </PpSlotBody>
  );
};

export default ContentList;
