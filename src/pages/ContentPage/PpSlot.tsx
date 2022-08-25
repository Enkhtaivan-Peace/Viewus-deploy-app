import React from "react";
import { Responsive, Wrapper } from "styles/components";
import SlotHeader from "./SlotHeader";
import useContent from "./store/contentHook";
import { PanelState } from "./store/contentVo";
import { ButtonColor, ButtonType } from "../../components/ComponentsType";
import Panel2 from "./Panel2/Panel2";
import Panel1 from "./Panel1/Panel1";

const PpSlot = () => {
  const {
    panelState,
    clearContentEditState,
    saveSlotContentList,
    selectedSlot,
    slotContentList,
  } = useContent();

  const saveChangedContentList = async () => {
    if (selectedSlot?.slot_id) {
      const resCode = await saveSlotContentList({
        slot_id: selectedSlot?.slot_id,
        will_modify_contents: slotContentList,
      });
      if (resCode === 200) {
        clearContentEditState();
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
          <Wrapper width="60%" minWidth={"700px"}>
            <Panel1 />
          </Wrapper>
          <Wrapper width="40%" minWidth={"600px"}>
            <Panel2 />
          </Wrapper>
        </Responsive>
      </Wrapper>
    </Wrapper>
  );
};

export default PpSlot;
