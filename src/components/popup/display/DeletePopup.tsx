import AbsPopup from "commons/popup/display/AbsPopup";
import { usePopupData } from "commons/popup/store/absPopupHook";
import React from "react";
import styled from "styled-components";
import { PopupType } from "../PopupType";

const ImageWrap = styled.div`
  //여기에서 퍼블리싱 처리 처리
`;

const ImageBox = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const DeletePopup = (): JSX.Element => {
  const { popupDo } = usePopupData<string>(PopupType.DELETEPOPUP);
  return (
    <AbsPopup type={PopupType.DELETEPOPUP}>
      <ImageWrap>
        <>{popupDo.data}</>
      </ImageWrap>
    </AbsPopup>
  );
};

export default DeletePopup;
