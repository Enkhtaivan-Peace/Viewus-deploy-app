import { rdxPopupOpen } from "commons/popup/store/popupR";
import {
  ButtonState,
  PopupCallBackParam,
} from "commons/popup/store/absPopupVo";
import { ButtonColor, ButtonSize } from "components/ComponentsType";
import { useDispatch } from "react-redux";
import { PopupType } from "./PopupType";
import { useAbsAlert, useAbsConfirm } from "commons/popup/store/absPopupHook";
import Button from "components/ui/Button";

export interface IProductCallBack<U> {
  state: boolean;
  list: Array<U>;
}
const commonButton = {
  color: ButtonColor.PRIMARY,
  btnSize: ButtonSize.MD,
  ellipsis: true,
  maxWidth: "125px",
};

export function useAlert() {
  const { alert } = useAbsAlert(Button);
  return { alert };
}

export function useConfirm() {
  const { confirm } = useAbsConfirm(Button);
  return { confirm };
}

export function usePostCodePopup() {
  const dispatch = useDispatch();
  const postcode = async <T>(data?: T, callBack?: () => void) => {
    dispatch(
      rdxPopupOpen({
        type: PopupType.POSTCODE,
        title: "주소검색",
        data,
        isClose: true,
        buttons: [],
        callBack: callBack,
      })
    );
  };
  return { postcode };
}

export function useImagePopup() {
  const dispatch = useDispatch();
  const image = async <T>(data?: T, callBack?: () => void) => {
    dispatch(
      rdxPopupOpen({
        type: PopupType.IMAGE,
        title: "이미지 미리보기",
        data,
        isClose: true,
        callBack: callBack,
      })
    );
  };
  return { image };
}

export function useGridPopup() {
  const dispatch = useDispatch();
  const GridPopup = async <T>(
    data?: T,
    title?: string,
    callBack?: (state: PopupCallBackParam) => void
  ) => {
    dispatch(
      rdxPopupOpen({
        width: 540,
        type: PopupType.GRID,
        title: title,
        data,
        isClose: true,
        callBack: callBack,
        buttons: [{ ...commonButton, text: "확인", state: ButtonState.OK }],
      })
    );
  };

  return { GridPopup };
}

export function useDeletePopup() {
  const dispatch = useDispatch();
  const openDeletePopup = async (
    data?: string,
    title?: string,
    callBack?: (state: PopupCallBackParam) => void
  ) => {
    dispatch(
      rdxPopupOpen({
        width: 540,
        type: PopupType.DELETEPOPUP,
        title,
        data,
        isClose: true,
        callBack,
        buttons: [
          { ...commonButton, text: "취소", state: ButtonState.NO },
          { ...commonButton, text: "삭제", state: ButtonState.OK },
        ],
      })
    );
  };

  return { openDeletePopup };
}
