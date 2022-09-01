import React, { useEffect, useMemo, useState } from "react";
import { Wrapper, Text, Position } from "styles/components";
import useContent from "../store/contentHook";
import ContentItem, {
  ContentType,
} from "../../../components/content/contentItem";
import List from "../../../components/ui/List";
import PanelHeader from "../Panel2/PanelHeader";
import {
  PpSlotBody1,
  OneAirEditBody,
  OneAirTagBody,
  Tag_1,
  TagBody,
} from "../style";
import { slotTypeName } from "../PpSlotBody";
import { IBindedPPs } from "../store/contentVo";
import { CusText } from "components/ui/typography";
import NumberTag from "./numberTag";

interface ContentListProps {
  type: ContentType.View | ContentType.Edit;
}

interface SlotErrorValidation extends IBindedPPs {
  hasError: boolean;
}

const OnairContentList = ({ type }: ContentListProps) => {
  const {
    slotContentList,
    getSlotContentList,
    selectedSlot,
    editSlotContents,
    clearPanel2,
    getSlotContent,
  } = useContent();

  const [slotList, setSlotList] = useState<IBindedPPs[]>([]);
  const [slotListValidation, setSlotListValidation] = useState<
    Array<Partial<SlotErrorValidation>>
  >([]);
  useEffect(() => {
    getSlotContentList(selectedSlot?.slot_id);
  }, [selectedSlot]);
  useEffect(() => {
    if (selectedSlot?.slot_id) {
      setSlotList(getSlotContent(selectedSlot?.slot_id as number));
    }
  }, [selectedSlot?.slot_id]);
  useEffect(() => {
    if (slotList.length > 0) {
      setSlotListValidation(() =>
        slotList.map(({ slot_pp_count, pp_id }) => ({
          slot_pp_count,
          pp_id,
          hasError:
            slotContentList.filter(el => el.pp_id === pp_id).length >
            (slot_pp_count as number),
        }))
      );
    }
  }, [slotList.length, slotContentList.length]);

  // const Len = () => {
  //   let plus = false;
  //   selectedSlot?.binded_pps.map(bin => {
  //     let slot_count = bin.slot_pp_count;
  //     const list = slotContentList.filter(
  //       lis => lis.pp_id === bin.pp_id
  //     ).length;
  //     if (list > (slot_count || 0)) {
  //       plus = true;
  //     }
  //   });
  //   return plus;
  // };
  // const PlusTo = useMemo(() => Len(), [Len]);
  return (
    <PpSlotBody1>
      {type === ContentType.Edit ? (
        <OneAirEditBody>
          <PanelHeader
            error={
              selectedSlot && slotContentList?.length > selectedSlot?.slot_count
            }
            title={`유통중인 콘텐 목록`}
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
      ) : (
        <PanelHeader
          title={`${slotTypeName(selectedSlot?.slot_type)} 유통 목록`}
          buttons={[
            { text: "닫기", onClick: clearPanel2 },
            { text: "편집하기", onClick: editSlotContents },
          ]}
        />
      )}
      <Wrapper overflow="auto" column padding="10px 0 20px">
        {slotContentList && slotContentList?.length > 0 ? (
          slotContentList?.map((item, idx: number) => (
            <ContentItem
              key={"content" + idx}
              index={idx + 1}
              state={type}
              {...item}
              hasExtraItems={
                slotListValidation.find(
                  el => item.pp_id === el.pp_id && el.hasError
                )
                  ? true
                  : false
              }
            />
          ))
        ) : (
          <List />
        )}
      </Wrapper>
    </PpSlotBody1>
  );
};
export default OnairContentList;
