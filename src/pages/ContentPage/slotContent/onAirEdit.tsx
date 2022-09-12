import React from "react";
import { Wrapper, Position } from "styles/components";
import { OneAirEditBody } from "../style";
import PanelHeader from "../Panel2/PanelHeader";
import useContent from "../store/contentHook";
import NumberTag from "./numberTag";
const OnAirEdit = () => {
  const { selectedSlot, slotContentList } = useContent();
  return (
    <OneAirEditBody>
      <PanelHeader
        error={
          selectedSlot && slotContentList?.length > selectedSlot?.slot_count
        }
        title={`유통중인 콘텐츠 목록`}
        text={`${slotContentList?.length}/${selectedSlot?.slot_count}`}
      />
      <Wrapper margin="0 6px">
        <Position gap="10px">
          {selectedSlot?.binded_pps ? (
            selectedSlot?.binded_pps.map((pps, idx: number) => {
              const count = pps.slot_pp_count;
              const slotLen = slotContentList.filter(
                el => el.pp_id === pps.pp_id
              ).length;
              return (
                <NumberTag
                  key={"tag" + idx}
                  label={pps.pp_name!}
                  count={count!}
                  slotLen={slotLen}
                />
              );
            })
          ) : (
            <div></div>
          )}
        </Position>
      </Wrapper>
    </OneAirEditBody>
  );
};

export default OnAirEdit;
