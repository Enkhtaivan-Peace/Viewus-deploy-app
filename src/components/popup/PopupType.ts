import { addPopup } from "commons/popup/AbsPopupType";
import { lazy } from "react";
import { IButton } from "../../commons/popup/store/absPopupVo";

export enum PopupType {
  POSTCODE = "postCode",
  IMAGE = "image",
  GRID = "Grid",
  DELETEPOPUP = "delete",
  ICON = "icon",
  COPY = "copy",
  SCRIPT_POPUP = "script_popup",
}

export interface IIconPopupData {
  title?: string;
  icon: string;
  message: string;
  buttons?: IButton[];
  isCloseBtn?: boolean;
}

export interface ICopyPopupData {
  title: string;
  script: string;
  pp_name: string[];
}

const Postcode = lazy(() => import("./display/DaumPostCode"));
const Image = lazy(() => import("./display/ImagePopup"));
const Grid = lazy(() => import("./display/GridPopup"));
const DeletePopup = lazy(() => import("./display/DeletePopup"));
const IconPopup = lazy(() => import("./display/IconPopup"));
const CopyPopup = lazy(() => import("./display/CopyPopup"));

addPopup(PopupType.POSTCODE, Postcode);
addPopup(PopupType.IMAGE, Image);
addPopup(PopupType.GRID, Grid);
addPopup(PopupType.DELETEPOPUP, DeletePopup);
addPopup(PopupType.ICON, IconPopup);
addPopup(PopupType.COPY, CopyPopup);
