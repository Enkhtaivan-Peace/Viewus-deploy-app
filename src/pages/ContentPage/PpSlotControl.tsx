import React from "react";
import { ButtonColor, ButtonSize, ButtonType } from "components/ComponentsType";
import Button from "components/ui/Button";
import {
  HeaderThreeButton,
  HeaderBox,
  HeaderTitleBox,
  Divider,
  PpNameTitle,
  DividerPpName,
  BestContentBox,
  BestContentTitle,
} from "./style";
import Switch from "components/uiCustom/switch/switch";
import { Title } from "styles/components";
const PpSlotControl = () => {
  return (
    <div>
      <HeaderBox>
        <HeaderTitleBox>
          <Title>PP사 슬롯 관리</Title>
          <HeaderThreeButton>
            <Button
              text="초기화"
              kinds={ButtonType.NORMAL}
              btnSize={ButtonSize.CONTENT}
              color={ButtonColor.WHITE}
            />
            <Button
              text="가져오기"
              kinds={ButtonType.BORDER}
              btnSize={ButtonSize.CONTENT_1}
              color={ButtonColor.CONTENT_1}
            />
            <Button text="저장하기" btnSize={ButtonSize.CUSTOMER} />
          </HeaderThreeButton>
        </HeaderTitleBox>
        <Divider />
        <PpNameTitle>PP사 이름</PpNameTitle>
        <BestContentBox>
          <BestContentTitle>인기 급상승</BestContentTitle>
          <Button
            text="초기화"
            btnSize={ButtonSize.CONTENT}
            color={ButtonColor.WHITE}
          />
          <Switch />
        </BestContentBox>
        <DividerPpName />
        <BestContentBox>
          <BestContentTitle>실시간 급상승</BestContentTitle>
          <Switch />
        </BestContentBox>
        <DividerPpName />
        <BestContentBox>
          <BestContentTitle>베스트 클릭</BestContentTitle>
          <Switch />
        </BestContentBox>
        <DividerPpName />
        <BestContentBox>
          <BestContentTitle>금주 BEST 인기글</BestContentTitle>
          <Switch />
        </BestContentBox>
      </HeaderBox>
    </div>
  );
};

export default PpSlotControl;
