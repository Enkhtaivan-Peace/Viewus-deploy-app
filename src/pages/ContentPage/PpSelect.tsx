import React from "react";
import Button from "components/ui/Button";
import {
  ButtonColor,
  ButtonIcon,
  ButtonSize,
  ButtonType,
} from "components/ComponentsType";
import {
  Divider,
  HeaderInput,
  SearchButton,
  SearchContainer,
  HeaderTitleBox,
} from "./style";
import PpSelectList from "components/uiCustom/list/ppselectllist";
import { ListTitleBox, Title, Wrapper } from "styles/components";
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
      <Wrapper column>
        <HeaderTitleBox>
          <Title>PP사 선택하기</Title>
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
      </Wrapper>
      <PpSelectList data={data} />
    </div>
  );
};

export default PpSelect;
