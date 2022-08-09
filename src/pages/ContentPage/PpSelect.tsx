import React from "react";
import Button from "components/ui/Button";
import {
  ButtonColor,
  ButtonIcon,
  ButtonSize,
  ButtonType,
} from "components/ComponentsType";
import {
  HeaderBox,
  HeaderTitle,
  HeaderTitleBox,
  HeaderInput,
  Divider,
  SearchButton,
  SearchContainer,
} from "./style";
import PpSelectList from "components/uiCustom/list/ppselectllist";
const data = [
  {
    id: Date.now(),
    name: "PP사 이름",
  },
  {
    id: Date.now() + 1,
    name: "PP사 이름",
  },
  {
    id: Date.now() + 2,
    name: "PP사 이름",
  },
  {
    id: Date.now() + 3,
    name: "PP사 이름",
  },
  {
    id: Date.now() + 4,
    name: "PP사 이름",
  },
  {
    id: Date.now() + 5,
    name: "PP사 이름",
  },
  {
    id: Date.now() + 6,
    name: "PP사 이름",
  },
];
const PpSelect = (props: any) => {
  return (
    <div>
      <HeaderBox>
        <HeaderTitleBox>
          <HeaderTitle>PP사 선택하기</HeaderTitle>
          <Button text="저장하기" btnSize={ButtonSize.CUSTOMER} />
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
      </HeaderBox>
      <PpSelectList data={data} />
    </div>
  );
};

export default PpSelect;
