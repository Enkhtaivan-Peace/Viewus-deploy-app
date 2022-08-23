/* eslint-disable react/jsx-key */
import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { Wrapper } from "styles/components";
import useContent from "../store/contentHook";
import Panel1Header from "./Panel1Header";
import { ButtonColor, ButtonSize } from "components/ComponentsType";
import Button from "components/ui/Button";

import { useGridPopup } from "components/popup/popupHook";
import Switch from "components/ui/switch/switch";
import PpSlotSwitch from "../PpSlotSwitch";
import { State } from "store";
import {
  Divider,
  BestContentBox,
  BestContentTitle,
  BestContentCenter,
  PpSlotBody,
  SwitchTop,
} from "../style";
import { usePageContext } from "pages/pageCtx/PageContext";

const Panel1 = () => {
  const { slotContent } = useSelector((state: State) => state.content);
  const { pplist } = useSelector((state: State) => state.ppsaReducer);
  const { clickedPpId, fetchSlotContent, toggleSwitch } = useContent();
  const { checkedList } = usePageContext();
  console.log("checkedList= ", checkedList);
  const { GridPopup } = useGridPopup();
  const handlePopup = () => {
    GridPopup();
  };
  const { isOpenLayout, openSlotLayout, closeSlotLayout } = useContent();
  console.log("isOpenLayout: ", isOpenLayout);
  useEffect(() => {
    const fetchData = async () => {
      const data = await fetchSlotContent(clickedPpId);
    };
    fetchData();
  }, [clickedPpId]);
  return (
    <Wrapper column>
      <PpSlotBody>
        {isOpenLayout && (
          <div>
            <Panel1Header
              headerName={
                pplist?.length > 0 ? pplist[clickedPpId - 1]?.name : null
              }
            />
            {slotContent ? (
              slotContent.length > 0 ? (
                (slotContent || []).map((slot, idx: any) => (
                  <SwitchTop key={`slot-` + idx}>
                    <BestContentBox>
                      <BestContentTitle>{slot.slot_type}</BestContentTitle>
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
                          change={() => toggleSwitch(slot.slot_id)}
                          value={slot.use_flag === 1 ? true : false}
                        />
                      </BestContentCenter>
                    </BestContentBox>
                    {slot.use_flag === 1 ? (
                      <PpSlotSwitch
                        slot_id={slot.slot_id}
                        data={slot.binded_pps}
                      />
                    ) : (
                      <div></div>
                    )}
                    <Divider />
                  </SwitchTop>
                ))
              ) : (
                <div></div>
              )
            ) : (
              <div></div>
            )}
          </div>
        )}
      </PpSlotBody>
    </Wrapper>
  );
};

export default Panel1;
