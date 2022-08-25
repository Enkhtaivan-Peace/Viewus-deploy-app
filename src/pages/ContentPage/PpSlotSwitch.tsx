import React, { useEffect } from "react";
import { ButtonColor, ButtonSize } from "components/ComponentsType";
import Button from "components/ui/Button";
import { Item, Text } from "styles/components";
import SelectBox, { UiSelectBox } from "components/ui/SelectBox";
import {
  Tag,
  TagText,
  TagContent,
  TagTitleContaner,
  PPTagContaner,
  TagTo,
  TagToText,
  PPSlotDelButton,
  PPListIcon,
  PpContentDel,
} from "./style";
import useContent from "./store/contentHook";
import { slotTimeSelectOption } from "./slotFields";
const PpSlotSwitch = (props: any) => {
  const {
    deletePP,
    refreshTimeChange,
    countChange,
    slotPpCountChange,
    showPPSwitchToP2,
    showSlotContents,
    addPPToSlot,
  } = useContent();

  const handleChangeTime = (e: any, id: any) => {
    refreshTimeChange(id, e.target.value);
  };
  const handleChangeCount = (e: any, id: any) => {
    countChange(id, e.target.value);
  };

  const handleAddPP = () => {
    addPPToSlot(props.elment);
    console.log(props);
  };

  const handleShowContent = () => {
    showSlotContents(props.elment);
  };

  const handleChangePpCount = (e: any, id: any, pp_id: any) => {
    slotPpCountChange(id, pp_id, e.target.value);
  };
  return (
    <Item>
      <TagTitleContaner>
        <PpContentDel>
          <TagContent>
            <Tag>
              <TagText>필터</TagText>
            </Tag>
            <Text color="#363636" mgLeft={11} size="sm">
              콘텐츠 전체 노출수량
            </Text>
            <div style={{ marginLeft: "30px" }}>
              <SelectBox
                selectType="id"
                dropStyle
                value={props.elment.slot_count}
                onChange={e => handleChangeCount(e, props.elment.slot_id)}
                data={[4, 6, 8, 10, 12]}
                // select={findIndex([4, 6, 8, 10, 12], props.elment.slot_count)}
              />
            </div>
          </TagContent>
          <Text mgLeft={30} mgRight={39} color="#363636" size="sm">
            라이프 사이클
          </Text>
          <SelectBox
            dropStyle2
            dropStyle
            selectType="id"
            displayId={"label"}
            valueId={"value"}
            data={slotTimeSelectOption}
            onChange={e => handleChangeTime(e, props.elment.slot_id)}
            value={props.elment.refresh_time}
          />
        </PpContentDel>
        <button
          style={{ background: "#fff", border: "0px" }}
          onClick={handleShowContent}
        >
          <PPListIcon />
        </button>
      </TagTitleContaner>
      {props.data ? (
        (props.data || []).map((el: any, idx: number) => {
          if (el.bind_crud === "delete") {
            return <div key={`deleted-${idx}`}></div>;
          } else {
            return (
              <PPTagContaner key={`pp-` + idx}>
                <PpContentDel>
                  <TagContent>
                    <TagTo>
                      <TagToText>PP</TagToText>
                    </TagTo>
                    <Text color="#363636" size="sm" mgLeft={10}>
                      {el.pp_name}
                    </Text>
                  </TagContent>
                  <Text mgLeft={254} mgRight={35} color="#363636" size="sm">
                    콘텐츠 노출 수량
                  </Text>
                  <SelectBox
                    dropStyle
                    data={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]}
                    selectType="id"
                    onChange={e =>
                      handleChangePpCount(e, props.elment.slot_id, el.pp_id)
                    }
                    value={el.slot_pp_count}
                  />
                </PpContentDel>
                <button
                  style={{
                    background: "#fff",
                    border: "0px",
                  }}
                  onClick={() => {
                    deletePP(props.elment.slot_id, el.pp_id);
                  }}
                >
                  <PPSlotDelButton />
                </button>
              </PPTagContaner>
            );
          }
        })
      ) : (
        <div></div>
      )}
      <Button
        text="+ PP사 추가하기"
        btnSize={ButtonSize.PP_Add}
        color={ButtonColor.WHITE}
        onClick={() =>
          showPPSwitchToP2(props.elment.binded_pps, props.elment.slot_id)
        }
      />
    </Item>
  );
};

export default PpSlotSwitch;
