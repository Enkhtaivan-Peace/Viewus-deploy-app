/* eslint-disable react/jsx-key */
import React, { useEffect, FC } from "react";
import { useSelector } from "react-redux";
import useContent from "./store/contentHook";
import Panel1Header from "./Panel1/Panel1Header";
import { ButtonColor, ButtonSize } from "components/ComponentsType";
import Button from "components/ui/Button";
import { useGridPopup } from "components/popup/popupHook";
import Switch from "components/ui/switch/switch";
import PpSlotSwitch from "./PpSlotSwitch";
import { State } from "store";
import {
  Divider,
  BestContentBox,
  BestContentTitle,
  BestContentCenter,
  PpSlotBody1,
  SwitchTop,
} from "./style";
import {
  ButtonState,
  PopupCallBackParam,
} from "commons/popup/store/absPopupVo";

export const slotTypeName = (name?: string) => {
  switch (name) {
    case "POPULAR_TOP":
      return "인기 급상승";
    case "REALTIME_TOP":
      return "실시간 급상승";
    case "CLICK_BEST":
      return "베스트클릭";
    case "WEEK_BEST":
      return "금주 BEST 인기글";
    default:
      return "";
  }
};

const PpSlotBody = () => {
  const { slotContent } = useSelector((state: State) => state.content);
  const { pplist } = useSelector((state: State) => state.ppsaReducer);
  const {
    clickedPpId,
    fetchSlotContent,
    toggleSwitch,
    importedPP,
    copyContentSlot,
  } = useContent();
  const { GridPopup } = useGridPopup();
  // const runCopyCustomer = async (state: PopupCallBackParam) => {
  //   if (state === ButtonState.OK) {
  //     const resCode = await slotContent;
  //   }
  //   return;
  // };
  const fetchData = async (url: string) => {
    const res = await copyContentSlot(url);
    console.log(res);
  };

  const handlePopup = () => {
    GridPopup();
    fetchData("301");
  };
  useEffect(() => {
    const fetchData = async () => {
      const data = await fetchSlotContent(clickedPpId);
    };
    fetchData();
  }, [clickedPpId]);
  return (
    <PpSlotBody1>
      <div>
        <Panel1Header
          headerName={pplist?.length > 0 ? pplist[clickedPpId - 1]?.name : null}
        />
        {slotContent ? (
          slotContent.length > 0 ? (
            (slotContent || []).map((slot, idx: any) => {
              if (slot.slot_type === "AD1") {
                return null;
              } else {
                return (
                  <SwitchTop key={`slot-` + idx}>
                    <BestContentBox>
                      <BestContentTitle>
                        {slotTypeName(slot.slot_type)}
                      </BestContentTitle>
                      <BestContentCenter>
                        <Button
                          text="스크립트 복사"
                          btnSize={ButtonSize.CONTENT_PP}
                          color={ButtonColor.WHITE}
                          onClick={handlePopup}
                        />
                        <Switch
                          id={`${slot.slot_id}`}
                          name="switch"
                          change={() => {
                            toggleSwitch(slot.slot_id);
                          }}
                          value={slot.use_flag === 1 ? true : false}
                        />
                      </BestContentCenter>
                    </BestContentBox>
                    {slot.use_flag === 1 ? (
                      <PpSlotSwitch elment={slot} data={slot.binded_pps} />
                    ) : (
                      <div></div>
                    )}
                    <Divider />
                  </SwitchTop>
                );
              }
            })
          ) : (
            <div></div>
          )
        ) : (
          <div></div>
        )}
      </div>
    </PpSlotBody1>
  );
};

export default PpSlotBody;
