import React from "react";
import AbsPopup from "commons/popup/display/AbsPopup";
import { usePopupData } from "commons/popup/store/absPopupHook";
import styled from "styled-components";
import { Position, WhiteLayer, Wrapper } from "styles/components";
import { IIconPopupData, PopupType } from "../PopupType";
import { CusText } from "components/ui/typography";
import Button from "components/ui/Button";
import { useDeletePopup } from "../popupHook";
import { FontFamilyKIND } from "components/ComponentsType";
const PopupWrapper = styled.div`
  position: relative;
  height: auto;
`;
const ImageWrap = styled.div`
  //여기에서 퍼블리싱 처리 처리
  width: 160px;
`;
const ImageBox = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const DeletePopup = (): JSX.Element => {
  const { popupDo } = usePopupData<IIconPopupData>(PopupType.DELETEPOPUP);
  console.log("deletePopupdo: ", popupDo);
  return (
    <PopupWrapper>
      {/* <WhiteLayer padding="20px 86px">
        <Wrapper column>
          <Position yAxis="flex-end">x</Position>
          <ImageWrap>
            <ImageBox src={popupDo?.data?.icon} />
          </ImageWrap>
          <CusText
            text={popupDo.data?.title!}
            font={FontFamilyKIND.NORMAL}
            size="lg"
          />
          <CusText
            text={popupDo.data?.message!}
            font={FontFamilyKIND.NORMAL}
            size="lg"
          />
          <Wrapper>
            <Position yAxis="space-around">
              {popupDo.data?.buttons?.map((button: any, idx: number) => (
                <Button key={"deleteBtn-" + idx} {...button} />
              ))}
            </Position>
          </Wrapper>
        </Wrapper>
      </WhiteLayer> */}
    </PopupWrapper>
  );
};

export default DeletePopup;
