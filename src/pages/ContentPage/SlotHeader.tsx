import React from "react";
import Button from "components/ui/Button";
import { CusText } from "components/ui/typography";
import styled from "styled-components";
import { Position } from "styles/components";
import { ButtonType, ButtonSize, ButtonColor } from "components/ComponentsType";
const HeaderWrapper = styled.div`
  width: 100%;
  height: auto;
  padding: 10px;
  margin-bottom: 10px;
  background: #fff;
`;
const SlotHeader = () => {
  return (
    <HeaderWrapper>
      <Position xAxis="center" yAxis="space-between">
        <CusText text="SlotManagement" />
        <Button
          type="submit"
          kinds={ButtonType.NORMAL}
          btnSize={ButtonSize.CUSTOMER}
          color={ButtonColor.CONTENT_2}
          thin={true}
          ellipsis={false}
          text="등록하기"
        />
      </Position>
    </HeaderWrapper>
  );
};

export default SlotHeader;
