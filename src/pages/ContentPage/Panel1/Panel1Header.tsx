import Button, { IButtonProps } from "components/ui/Button";
import React from "react";
import {
  ButtonColor,
  ButtonIcon,
  ButtonSize,
  ButtonType,
} from "components/ComponentsType";
import { ButtonBody, DividerPpName, HeaderTitleBox } from "../style";
import useContent from "../store/contentHook";
import { CusText } from "components/ui/typography";
import { useSelector } from "react-redux";
import { State } from "store";
import useLoading from "commons/loading/store/loadingHook";
import LoadingView from "commons/loading/LoadingView";
import usePPsa from "pages/PpSaPage/store/ppsaHook";
import { useIconPopup } from "components/popup/popupHook";

const Panel1Header = (props: { headerName: string }) => {
  const { showPPToP2, clickedPpId, fetchSlotSettings, saveSlotSettings } =
    useContent();
  const { fetchPPsa } = usePPsa();
  const { slotSettings } = useSelector((state: State) => state.content);
  const { on, off } = useLoading();
  const { showIconPopup } = useIconPopup();
  const handlerSaveSettings = async () => {
    on();
    const newData = slotSettings.filter(slot => slot.binded_pps.length > 0);
    let red = false;
    let plus = 0;

    newData.map(el => {
      el.binded_pps.map(e => {
        plus += e.slot_pp_count as number;
      });
      if (el.slot_count !== plus) {
        red = true;
      }
      plus = 0;
    });

    if (red) {
      off();
      showIconPopup(
        "warning",
        "./images/icon/ico_exclamation.png",
        "콘텐츠 수량을 다시 확인 해주세요"
      );
    } else {
      const resData = await saveSlotSettings(newData);
      if (resData === 200) {
        off();
        fetchPPsa("page=0&length=30");
        fetchSlotSettings(clickedPpId);
        showIconPopup(
          "warning",
          "./images/icon/ico_check.png",
          "슬롯 정보가 저장되었습니다."
        );
      } else {
        off();
        alert(resData);
      }
    }
  };
  return (
    <>
      <HeaderTitleBox>
        <CusText text={props.headerName} title />
        <ButtonBody>
          <Button
            text="초기화"
            thin
            kinds={ButtonType.BORDER}
            btnSize={ButtonSize.CONTENT}
            color={ButtonColor.DARK}
            onClick={fetchSlotSettings.bind(null, clickedPpId)}
          />
          <Button
            text="가져오기"
            thin
            onClick={showPPToP2}
            kinds={ButtonType.BORDER}
            btnSize={ButtonSize.CONTENT}
            color={ButtonColor.DARK}
          />
          <Button
            text="슬롯저장"
            thin
            kinds={ButtonType.BORDER}
            btnSize={ButtonSize.CONTENT}
            color={ButtonColor.DARK}
            onClick={handlerSaveSettings.bind(null)}
          />
        </ButtonBody>
        <LoadingView></LoadingView>
      </HeaderTitleBox>
      <DividerPpName />
    </>
  );
};

export default React.memo(Panel1Header);
