import React from "react";
import Button, { IButtonProps } from "components/ui/Button";
import styled from "styled-components";
import { Position } from "styles/components";
import { ButtonType, ButtonSize, ButtonColor } from "components/ComponentsType";
import { ButtonBody } from "./style";
import { CusText } from "components/ui/typography";
import { FontFamilyKIND } from "components/ComponentsType";
const HeaderWrapper = styled.div`
  width: 100%;
  height: auto;
  padding: 10px;
  margin-top: 5px;
  margin-bottom: 5px;
  background: #fff;
  @media (min-width: 920px) {
    margin-top: 0;
  }
`;

interface SlotHeaderProps {
  title: string;
  buttons?: IButtonProps[];
}
const SlotHeader = ({ title, buttons }: SlotHeaderProps) => {
  return (
    <HeaderWrapper>
      <Position xAxis="center" yAxis="space-between">
        <CusText text={title} font={FontFamilyKIND.BOLD} />
        {buttons && (
          <ButtonBody>
            {buttons.map((button, idx) => (
              <Button
                key={"slot-hbtn" + idx}
                thin
                kinds={ButtonType.BORDER}
                btnSize={ButtonSize.CONTENT}
                color={ButtonColor.BLACK}
                {...button}
              />
            ))}
          </ButtonBody>
        )}
      </Position>
    </HeaderWrapper>
  );
};

export default React.memo(SlotHeader);
