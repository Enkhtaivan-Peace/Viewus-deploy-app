import React from "react";
import Button, { IButtonProps } from "components/ui/Button";
import styled from "styled-components";
import { Position, Text, Title } from "styles/components";
import { ButtonType, ButtonSize, ButtonColor } from "components/ComponentsType";
import { ButtonBody, HeaderTitleBox } from "./style";
const HeaderWrapper = styled.div`
  width: 100%;
  height: auto;
  padding: 10px;
  margin-bottom: 5px;
  background: #fff;
`;

interface SlotHeaderProps {
  title: string;
  buttons?: IButtonProps[];
}
const SlotHeader = ({ title, buttons }: SlotHeaderProps) => {
  return (
    <HeaderWrapper>
      <Position xAxis="center" yAxis="space-between">
        <Title size="md" weight="700px">
          {title}
        </Title>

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

export default SlotHeader;
