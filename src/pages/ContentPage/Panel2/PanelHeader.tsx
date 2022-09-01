/* eslint-disable react/jsx-key */
import Button, { IButtonProps } from "components/ui/Button";
import React from "react";
import { Position, Wrapper } from "styles/components";
import { ButtonType, ButtonSize, ButtonColor } from "components/ComponentsType";
import { ButtonBody, Divider } from "../style";
import { CusText } from "components/ui/typography";
import { FontFamilyKIND } from "components/ComponentsType";

interface PanelHeaderProps {
  title?: string;
  text?: string;
  buttons?: IButtonProps[];
  children?: JSX.Element;
  error?: boolean;
}

const PanelHeader = ({
  text,
  title,
  buttons,
  children,
  error,
}: PanelHeaderProps) => {
  return (
    <Wrapper column padding="5px">
      <Position yAxis="space-between">
        <CusText size="xl" text={title!} font={FontFamilyKIND.BOLD} />
        <CusText
          color={error ? "rgba(255, 0, 0)" : "#000"}
          size="md"
          text={text!}
          font={FontFamilyKIND.NORMAL}
        />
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
      </Position>
      <Divider />
    </Wrapper>
  );
};

export default React.memo(PanelHeader);
