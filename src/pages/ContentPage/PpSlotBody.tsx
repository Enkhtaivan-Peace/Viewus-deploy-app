/* eslint-disable react/jsx-key */
import { useEffect } from "react";
import { useSelector } from "react-redux";
import useContent from "./store/contentHook";
import Panel1Header from "./Panel1/Panel1Header";
import { ButtonColor, ButtonSize } from "components/ComponentsType";
import Button from "components/ui/Button";
import { useGridPopup } from "components/popup/popupHook";
import Switch from "components/ui/switch/switch";
import PpSlotSwitch from "./PpSlotSwitch";
import { State } from "store";
import copy from "copy-to-clipboard";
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
import usePPsa from "../PpSaPage/store/ppsaHook";
export const slotTypeName = (name?: string) => {
  switch (name) {
    case "POPULAR_TOP":
      return "인기 급상승";
    case "REALTIME_TOP":
      return "실시간 급상승";
    case "CLICK_BEST":
      return "베스트 클릭";
    case "WEEK_BEST":
      return "금주 BEST 인기글";
    default:
      return "";
  }
};

const PpSlotBody = () => {
  const { pplist } = usePPsa();
  const {
    clickedPpId,
    fetchSlotSettings,
    toggleSwitch,
    slotSettings,
    copyContentSlot,
  } = useContent();
  const { GridPopup } = useGridPopup();
  const fetchData = async (url: string) => {
    const res = await copyContentSlot(url);
    return res;
  };

  const handlePopup = async (url: string) => {
    const data = await fetchData(url);
    const copyPpScript = async (state: PopupCallBackParam) => {
      if (state === ButtonState.OK) {
        const copyScript = await copy(`${data?.script_dom}`);
        return copyScript;
      }
    };
    if (data?.binded_pps) {
      const ppBind = (data.binded_pps || []).map(pps => pps.pp_name);
      const pp_title =
        pplist?.length > 0 ? pplist[clickedPpId - 1]?.name : null;
      GridPopup(
        `${ppBind} :::<<<>>>::: ${data?.script_dom}`,
        `${pp_title}`,
        copyPpScript
      );
    } else {
      GridPopup("no result");
    }
  };
  useEffect(() => {
    fetchSlotSettings(clickedPpId);
  }, [clickedPpId]);
  return (
    <PpSlotBody1>
      <Panel1Header
        headerName={pplist?.length > 0 ? pplist[clickedPpId - 1]?.name : ""}
      />
      {slotSettings ? (
        slotSettings.length > 0 ? (
          (slotSettings || []).map((slot, idx: number) => {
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
                        onClick={() => handlePopup(`${slot.slot_id}`)}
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
                    <PpSlotSwitch slot={slot} />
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
    </PpSlotBody1>
  );
};

export default PpSlotBody;
