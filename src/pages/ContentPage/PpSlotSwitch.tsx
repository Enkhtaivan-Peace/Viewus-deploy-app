import React, { FormEvent, FunctionComponent, useEffect, useMemo } from "react";
import {
  ButtonColor,
  ButtonIcon,
  ButtonSize,
  ButtonType,
} from "components/ComponentsType";
import Button from "components/ui/Button";
import { Item, Text } from "styles/components";
import SelectBox from "components/ui/SelectBox";
import { IconBtn } from "styles/components";
import type { IFetchSlotSettings, IBindedPPs } from "./store/contentVo";
import {
  Tag,
  TagText,
  TagContent,
  TagTitleContaner,
  PPTagContaner,
  TagTo,
  TagToText,
  PPSlotDelButton,
  PpContentDel,
  SelectBoxBody,
  TextSelectBody,
} from "./style";
import useContent from "./store/contentHook";
import { slotTimeSelectOption } from "./slotFields";

const Sum = (data: any) => {
  let plus = 0;
  data.map((dat: any) => {
    plus += dat.slot_pp_count;
  });
  return plus;
};
export interface PpSlotSwitchProps {
  slot: IFetchSlotSettings;
}

const PpSlotSwitch: FunctionComponent<PpSlotSwitchProps> = ({ slot }) => {
  const {
    deleteSlotBindedPP,
    refreshTimeChange,
    countChange,
    slotPpCountChange,
    showPPSwitchToP2,
    showSlotContents,
    changeValueIsRed,
    isRed,
  } = useContent();

  const countError = useMemo(
    () => Sum(slot.binded_pps) !== slot.slot_count,
    [slot]
  );

  const handleChangeTime = (e: FormEvent, id: number) => {
    refreshTimeChange(id, +(e.target as HTMLInputElement).value);
  };
  const handleChangeCount = (e: FormEvent, id: number) => {
    countChange(id, +(e.target as HTMLInputElement).value);
  };

  const handleShowContent = () => {
    showSlotContents(slot);
  };
  // const Plus = useMemo(() => Sum(props.data), [props.data]);
  const handleChangePpCount = (e: FormEvent, id: number, pp_id: number) => {
    slotPpCountChange(id, pp_id, +(e.target as HTMLInputElement).value);
  };
  const checkerFunction = useMemo(() => {
    let checker = true;
    slot.binded_pps.map(el => {
      if (el.bind_id) {
        checker = false;
      }
    });
    return checker;
  }, [slot]);
  useEffect(() => {
    changeValueIsRed(countError);
  }, [countError]);
  return (
    <Item>
      <TagTitleContaner>
        <PpContentDel>
          <TagContent>
            <Tag>
              <TagText>필터</TagText>
            </Tag>
            <Text truncate color="#363636" mgLeft={11} size="sm">
              콘텐츠 전체 노출수량
            </Text>
            <SelectBoxBody>
              <SelectBox
                selectType="id"
                dropStyle
                value={slot.slot_count === 0 ? "선택" : slot.slot_count}
                onChange={e => handleChangeCount(e, slot.slot_id)}
                data={[4, 6, 8, 10, 12]}
                // select={findIndex([4, 6, 8, 10, 12], props.elment.slot_count)}
              />
            </SelectBoxBody>
          </TagContent>
          <Text truncate mgLeft={102} mgRight={39} color="#363636" size="sm">
            라이프 사이클
          </Text>
          <SelectBox
            dropStyle2
            dropStyle
            selectType="id"
            displayId={"label"}
            valueId={"value"}
            data={slotTimeSelectOption}
            onChange={e => handleChangeTime(e, slot.slot_id)}
            value={slot.refresh_time}
          />
        </PpContentDel>
        <IconBtn mr="13px">
          <Button
            kinds={ButtonType.BORDER}
            iconPosition="center"
            color={ButtonColor.WHITE}
            iconName={ButtonIcon.LIST}
            onClick={handleShowContent}
            disabled={checkerFunction}
            btnSize={ButtonSize.XS}
          />
        </IconBtn>
      </TagTitleContaner>
      {slot.binded_pps ? (
        slot.binded_pps.map((el: IBindedPPs, idx: number) => {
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
                  <TextSelectBody>
                    <Text
                      truncate
                      mgLeft={314}
                      mgRight={40}
                      color="#363636"
                      size="sm"
                    >
                      콘텐츠 노출 수량
                    </Text>
                    <div style={countError ? { color: "#FF0000" } : {}}>
                      <SelectBox
                        dropStyle
                        error={countError}
                        data={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]}
                        selectType="id"
                        onChange={e => {
                          handleChangePpCount(e, slot.slot_id, el.pp_id);
                        }}
                        value={el.slot_pp_count}
                      />
                    </div>
                  </TextSelectBody>
                </PpContentDel>
                <IconBtn mr="11px">
                  <Button
                    kinds={ButtonType.BORDER}
                    iconPosition="center"
                    color={ButtonColor.WHITE}
                    iconName={ButtonIcon.DEL}
                    onClick={() => {
                      deleteSlotBindedPP(slot.slot_id, el.pp_id);
                    }}
                    btnSize={ButtonSize.XS}
                  />
                </IconBtn>
                {/* <PPSlotDelButton>
                  <button
                    style={{
                      background: "#fff",
                      border: "0px",
                    }}
                    onClick={() => {
                      deleteSlotBindedPP(slot.slot_id, el.pp_id);
                    }}
                  ></button>
                </PPSlotDelButton> */}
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
        onClick={() => showPPSwitchToP2(slot.binded_pps, slot.slot_id)}
      />
    </Item>
  );
};

export default React.memo(PpSlotSwitch);
