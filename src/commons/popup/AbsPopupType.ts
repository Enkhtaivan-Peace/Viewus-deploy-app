import React, { lazy } from "react";

// NOTE: 공통 레이어팝업
const InputPopup = lazy(() => import("./display/InputPopup"));
const AlertOrConfirm = lazy(() => import("./display/AlertOrConfirm"));

export enum AbsPopupType {
  ALERT = "alert",
  CONFIRM = "confirm",
  WARNING = "waring",
  INPUT = "input",
}

const popups: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: React.LazyExoticComponent<React.ComponentType<any>>;
} = {
  [AbsPopupType.ALERT]: AlertOrConfirm,
  [AbsPopupType.CONFIRM]: AlertOrConfirm,
  [AbsPopupType.WARNING]: AlertOrConfirm,
  [AbsPopupType.INPUT]: InputPopup,
};

export function addPopup(
  key: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  popup: React.LazyExoticComponent<React.ComponentType<any>>
) {
  popups[key] = popup;
}

export function getPopup(key: string) {
  return popups[key];
}
