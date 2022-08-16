import React from "react";
import Button from "components/ui/Button";
import {
  ButtonColor,
  ButtonIcon,
  ButtonSize,
  ButtonType,
} from "components/ComponentsType";
import ListPP from "components/uiCustom/list/pplist";
import {
  HeaderThreeButton,
  HeaderBox,
  HeaderTitleBox,
  HeaderInput,
  Divider,
  SearchButton,
  SearchContainer,
} from "./style";
import { Title } from "styles/components";
const data = [
  {
    id: Date.now() + 1,
    content:
      "가나다라마바사 아자차카 가나다라마바사 아자차카 가나다라마바사 아자차카 가나다라마바사 아자차카",
    smallText: "PP명ㅣPP 전체 카테고리 ㅣ콘텐츠 등록시간",
  },
  {
    id: Date.now() + 2,
    content:
      "가나다라마바사 아자차카 가나다라마바사 아자차카 가나다라마바사 아자차카 가나다라마바사 아자차카",
    smallText: "PP명ㅣPP 전체 카테고리 ㅣ콘텐츠 등록시간",
  },
  {
    id: Date.now() + 3,
    content:
      "가나다라마바사 아자차카 가나다라마바사 아자차카 가나다라마바사 아자차카 가나다라마바사 아자차카",
    smallText: "PP명ㅣPP 전체 카테고리 ㅣ콘텐츠 등록시간",
  },
];
const PpSlotContents = (props: any) => {
  return (
    <div>
      <HeaderBox>
        <HeaderTitleBox>
          <Title>슬롯별 콘텐츠 관리</Title>
          <HeaderThreeButton>
            <Button
              text="초기화"
              btnSize={ButtonSize.CONTENT}
              color={ButtonColor.WHITE}
            />
            <Button
              text="등록하기"
              kinds={ButtonType.BORDER}
              btnSize={ButtonSize.CONTENT_2}
              color={ButtonColor.CONTENT_2}
            />
            <Button text="저장하기" btnSize={ButtonSize.CUSTOMER} />
          </HeaderThreeButton>
        </HeaderTitleBox>
        <Divider />
        <SearchContainer>
          <HeaderInput placeholder="PP사 검색" />
          <SearchButton>
            <Button
              kinds={ButtonType.BORDER}
              iconPosition="center"
              iconName={ButtonIcon.SEARCH}
              color={ButtonColor.SEARCH}
            />
          </SearchButton>
        </SearchContainer>
        <ListPP data={data} />
      </HeaderBox>
    </div>
  );
};

export default PpSlotContents;
