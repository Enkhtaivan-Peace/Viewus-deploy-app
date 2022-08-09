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
  HeaderTitle,
  HeaderTitleBox,
  HeaderInput,
  Divider,
  SearchButton,
  SearchContainer,
} from "./style";

const PpSlotContents = (props: any) => {
  return (
    <div>
      <HeaderBox>
        <HeaderTitleBox>
          <HeaderTitle>슬롯별 콘텐츠 관리</HeaderTitle>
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
        <ListPP />
      </HeaderBox>
    </div>
  );
};

export default PpSlotContents;
