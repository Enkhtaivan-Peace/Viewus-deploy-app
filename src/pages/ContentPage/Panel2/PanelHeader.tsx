import Button, { IButtonProps } from "components/ui/Button";
import React from "react";
import { Title } from "styles/components";
import { ButtonType, ButtonSize, ButtonColor } from "components/ComponentsType";
import { ButtonBody, Divider, HeaderTitleBox } from "../style";

interface PanelHeaderProps {
  title?: string;
  buttons: IButtonProps[];
}

const PanelHeader = ({ title, buttons }: PanelHeaderProps) => {
  return (
    <>
      <HeaderTitleBox>
        <Title>{title}</Title>
        <ButtonBody>
          {buttons.map(btn => (
            <Button
              thin
              kinds={ButtonType.BORDER}
              btnSize={ButtonSize.CONTENT}
              color={ButtonColor.DARK}
              {...btn}
            />
          ))}
        </ButtonBody>
      </HeaderTitleBox>
      <Divider />
    </>
  );
};

export default PanelHeader;
