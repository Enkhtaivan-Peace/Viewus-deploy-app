import PPCompanyList from "components/uiCustom/list/ppcompanylist";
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
    companyName: "PP사 이름",
    watched: "999",
  },
  {
    id: Date.now() + 2,
    companyName: "PP사 이름",
    watched: "999",
  },
  {
    id: Date.now() + 3,
    companyName: "PP사 이름",
    watched: "999",
  },
  {
    id: Date.now() + 4,
    companyName: "PP사 이름",
    watched: "999",
  },
];
const PpContentControl = (props: any) => {
  return (
    <div>
      <HeaderBox>
        <HeaderTitleBox>
          <Title>PP사 관리</Title>
          <Button text="등록하기" btnSize={ButtonSize.CUSTOMER} />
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
      <PPCompanyList data={data} />
    </div>
  );
};

export default PpContentControl;
