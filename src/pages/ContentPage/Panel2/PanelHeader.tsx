/* eslint-disable react/jsx-key */
import Button, { IButtonProps } from "components/ui/Button";
import React from "react";
import { Title, Text } from "styles/components";
import { ButtonType, ButtonSize, ButtonColor } from "components/ComponentsType";
import { ButtonBody, Divider, HeaderTitleBox } from "../style";

interface PanelHeaderProps {
  title?: string;
  text?: string;
  buttons?: IButtonProps[];
  children?: JSX.Element;
}

const PanelHeader = ({ text, title, buttons, children }: PanelHeaderProps) => {
  return (
    <>
      <HeaderTitleBox>
        <Title size="xs" weight="500px">
          {title}
        </Title>
        <Text size="md" weight="500px" color="#000">
          {text}
        </Text>
        {buttons && (
          <ButtonBody>
            {buttons.map((btn, idx) => (
              <Button
                key={"header-btn" + idx}
                thin
                kinds={ButtonType.BORDER}
                btnSize={ButtonSize.CONTENT}
                color={ButtonColor.DARK}
                {...btn}
              />
            ))}
          </ButtonBody>
        )}
        {children}
      </HeaderTitleBox>
      <Divider />
    </>
  );
};

export default PanelHeader;
