import React from "react";
import { Responsive, Wrapper } from "styles/components";
import SlotHeader from "./SlotHeader";
import useContent from "./store/contentHook";
import { PanelState } from "./store/contentVo";
import { ButtonColor, ButtonType } from "../../components/ComponentsType";
import Panel2 from "./Panel2/Panel2";
import Panel1 from "./Panel1/Panel1";
import { useIconPopup } from "components/popup/popupHook";
import useLoading from "commons/loading/store/loadingHook";

const PpSlot = () => {
  const {
    panelState,
    clearContentEditState,
    saveSlotContentList,
    selectedSlot,
    slotContentList,
  } = useContent();
  const { showIconPopup } = useIconPopup();
  const { on, off } = useLoading();

  const saveChangedContentList = async () => {
    on();
    let isRed = false;
    selectedSlot?.binded_pps.map(pps => {
      const PpCount = pps.slot_pp_count;
      const Content = slotContentList.filter(
        li => li.pp_id === pps.pp_id
      ).length;
      if (PpCount !== Content) {
        isRed = true;
      }
    });
    if (isRed) {
      off();
      showIconPopup(
        "warning",
        "./images/icon/ico_exclamation.png",
        "콘텐츠 수량을 다시 확인 해주세요"
      );
    } else {
      if (selectedSlot?.slot_id) {
        off();
        const resCode = await saveSlotContentList({
          slot_id: selectedSlot?.slot_id,
          will_modify_contents: slotContentList,
        });
        if (resCode === 200) {
          off();
          clearContentEditState();
        }
      }
    }
  };

  return (
    <Wrapper column>
      {panelState === PanelState.editContents ? (
        <SlotHeader
          title="슬롯이름 유통 관리"
          buttons={[
            {
              text: "취소",
              onClick: clearContentEditState,
              color: ButtonColor.DARK,
            },
            {
              text: "저장하고 나가기",
              kinds: ButtonType.NORMAL,
              onClick: saveChangedContentList,
            },
          ]}
        />
      ) : (
        <SlotHeader title="PP사 슬롯 관리" />
      )}
      <Wrapper>
        <Responsive>
          <Wrapper width="60%">
            <Panel1 />
          </Wrapper>
          <Wrapper width="40%" resMt>
            <Panel2 />
          </Wrapper>
        </Responsive>
      </Wrapper>
    </Wrapper>
  );
};

export default React.memo(PpSlot);
