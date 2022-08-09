import { addPopup } from "commons/popup/AbsPopupType";
import { lazy } from "react";

export enum PopupType {
  POSTCODE = "postCode",
  IMAGE = "image",
  GRID = "Grid",
  DELETEPOPUP = "delete",
}

const Postcode = lazy(() => import("./display/DaumPostCode"));
const Image = lazy(() => import("./display/ImagePopup"));
const Grid = lazy(() => import("./display/GridPopup"));
const DeletePopup = lazy(() => import("./display/DeletePopup"));

addPopup(PopupType.POSTCODE, Postcode);
addPopup(PopupType.IMAGE, Image);
addPopup(PopupType.GRID, Grid);
addPopup(PopupType.DELETEPOPUP, DeletePopup);
