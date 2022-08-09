import PPCompanyList from "components/uiCustom/list/ppcompanylist";
import React, { useState } from "react";
import { styled } from "styles/theme";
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
const PpContentControl = (props: any) => {
  const [clicked, setClicked] = useState(false);
  const handleChange = () => {
    setClicked(!clicked);
  };
  return (
    <div>
      <HeaderBox>
        <HeaderTitleBox>
          <HeaderTitle>PP사 관리</HeaderTitle>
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
      <PPCompanyList onClick={handleChange} clicked={clicked} />
      <PPCompanyList />
      <PPCompanyList />
    </div>
  );
};

export default PpContentControl;
