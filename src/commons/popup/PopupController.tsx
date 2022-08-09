import React, { Suspense } from "react";
import styled from "styled-components";
import usePopup from "./store/absPopupHook";
import { getPopup } from "./AbsPopupType";
import Spinner from "../loading/display/Spinner";

const PopupArea = styled.section`
  display: flex;
  position: fixed;
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: center;
  z-index: 9999;
`;

const PopupBack = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  background-color: #000000;
  opacity: 0.4;
`;

const PopupContiner = styled.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  align-items: center;
  z-index: 1;
`;

function Popup() {
  const { isPopup, popupDo } = usePopup();
  if (popupDo.length > 0) {
    return (
      <>
        {isPopup === false ? (
          ""
        ) : (
          <>
            {popupDo.map(popup => {
              const SpecificStory = getPopup(popup.type);
              return (
                <PopupArea key={popup.type}>
                  <PopupBack />
                  <PopupContiner>
                    <Suspense fallback={<Spinner text="로딩중입니다." />}>
                      <SpecificStory type={popup.type} data={popup} />
                    </Suspense>
                  </PopupContiner>
                </PopupArea>
              );
            })}
          </>
        )}
      </>
    );
  } else {
    return <></>;
  }
}

export default Popup;
