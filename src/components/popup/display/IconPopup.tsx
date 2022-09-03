import AbsPopup from "commons/popup/display/AbsPopup";
import {
  useAbsPopupTitle,
  usePopupData,
} from "commons/popup/store/absPopupHook";
import React from "react";
import { IIconPopupData, PopupType } from "../PopupType";
import styled from "styled-components";
import { Position, Text, Wrapper } from "styles/components";
import Button from "../../ui/Button";
import { IButton } from "../../../commons/popup/store/absPopupVo";
import { CusText } from "components/ui/typography";
import { ButtonType } from "components/ComponentsType";

const IconComponent = styled.img<{
  iconName?: string;
}>`
  width: 80px;
  height: 80px;
  margin: auto;
`;
const PopupBody = styled.div`
  text-align: center;
`;
const CloseButton = styled.button`
  color: #e3e3e3;
  outline: none;
  border: none;
  background: transparent;
  text-align: right;
`;
const IconPopup = (): JSX.Element => {
  const { popupDo } = usePopupData<IIconPopupData>(PopupType.ICON);
  const { close } = useAbsPopupTitle(PopupType.ICON);
  const checkBorder = (buttons: any): boolean => {
    let border = buttons.length > 1 ? true : false;
    return border;
  };
  console.log("popupdata+++++++++>", popupDo.data?.buttons?.length);
  return (
    <AbsPopup type={PopupType.ICON}>
      <Wrapper column>
        {popupDo.data?.isCloseBtn && (
          <CloseButton onClick={() => close()}>x</CloseButton>
        )}
        <IconComponent src={popupDo.data?.icon} />
        <PopupBody>
          <Text mgTop={20} align="center">
            {popupDo.data?.title}
          </Text>
          <Text
            mgTop={20}
            mgBottom={20}
            color="#363636"
            size="xl"
            align="center"
          >
            {popupDo.data?.message}
          </Text>
        </PopupBody>
      </Wrapper>
      <Wrapper
        column
        padding="10px 0 0 0"
        borderT={checkBorder(popupDo.data?.buttons)}
      >
        <Position yAxis="space-around">
          {popupDo.data?.buttons?.map((item: IButton, idx: number) => (
            <Button
              key={"btn-" + idx}
              {...item}
              kinds={ButtonType.NONE}
              onClick={close.bind(null, item?.state, undefined)}
            />
          ))}
        </Position>
      </Wrapper>
    </AbsPopup>
  );
};

export default IconPopup;
