import React from "react";
import type { AbsPopupType } from "../AbsPopupType";

export interface IPopupState<
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  T = any,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  U extends PopupCallBackParam = any
> {
  isPopup: boolean;
  popup: { [key: string]: IPopupDo<T, U> };
  popupAr: Array<IPopupDo<T, U>>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  returnData: { [key: string]: { [key: string]: any } };
}

export enum ButtonState {
  OK = 1,
  NO = 0,
}

export interface IButton {
  text: string;
  state?: ButtonState;
}

export type PopupCallBackParam =
  | { state?: ButtonState }
  | ButtonState
  | undefined;

export type PopupType = AbsPopupType | string;
export type AlertParam = string | { message: string; title?: string };
export type ConfirmParam = AlertParam;

/**
 * 팝업 데이터
 */
export interface IPopupDo<
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  T = any,
  U extends PopupCallBackParam = undefined
> {
  type: PopupType;
  title?: string;
  width?: number | string;
  data?: T;
  isClose?: boolean;
  buttons?: Array<IButton>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  buttonComponent?: React.FC<any>;
  buttonWrapper?: React.FC;
  callBack?: (value?: U) => void;
}
