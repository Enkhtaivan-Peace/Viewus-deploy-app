import { IUiAction } from "./uiR";

enum UiCenter {
  INIT = "init",
  REMOVE = "remove",
  DEFAULT = "default",
}
const center: { [key: string]: Array<IUiAction> } = {};
const codeCenter: { [key: string]: NodeJS.Timeout } = {};
center[UiCenter.INIT] = [];
center[UiCenter.REMOVE] = [];

/**
 * ui 초기화시 한번에 호출되게 하기 위해 처리되는 로직
 * @returns
 */
export function getInit() {
  return center[UiCenter.INIT];
}

export function getRemove() {
  return center[UiCenter.REMOVE];
}

export function getUi(key?: string) {
  switch (key) {
    case undefined:
      return center[UiCenter.DEFAULT];
    default:
      return center[key];
  }
}

/**
 * ui 초기화시 등록된 호출이 끝났을경우 초기화를 위해 호출됨
 */
export function resetInit() {
  center[UiCenter.INIT] = [];
}
export function resetRemove() {
  center[UiCenter.REMOVE] = [];
}

export function resteUi(key?: string) {
  switch (key) {
    case undefined:
      center[UiCenter.DEFAULT] = [];
      break;
    default:
      center[key] = [];
      break;
  }
}

/**
 * ui 초기화시 한번에 처리되게 등록하는 로직
 * @param value
 */
export function addInit(value: IUiAction, callBack?: () => void) {
  center[UiCenter.INIT].push(value);
  if (codeCenter[UiCenter.INIT] !== undefined) {
    clearTimeout(codeCenter[UiCenter.INIT]);
  }
  codeCenter[UiCenter.INIT] = setTimeout(() => {
    if (center[UiCenter.INIT].length > 0 && callBack !== undefined) {
      callBack();
      delete codeCenter[UiCenter.INIT];
    }
  }, 100);
}

export function removeEnd(value: IUiAction, callBack?: () => void) {
  center[UiCenter.REMOVE].push(value);
  if (codeCenter[UiCenter.REMOVE] !== undefined) {
    clearTimeout(codeCenter[UiCenter.REMOVE]);
  }
  codeCenter[UiCenter.REMOVE] = setTimeout(() => {
    if (center[UiCenter.REMOVE].length > 0 && callBack !== undefined) {
      callBack();
      delete codeCenter[UiCenter.REMOVE];
    }
  }, 100);
}

export function addUi(vo: IUiAction, key?: string) {
  switch (key) {
    case undefined:
      if (center[UiCenter.DEFAULT] === undefined) {
        center[UiCenter.DEFAULT] = [];
      }
      return center[UiCenter.DEFAULT].push(vo);
    default:
      if (center[key] === undefined) {
        center[key] = [];
      }
      return center[key].push(vo);
  }
}

/**
 * @param INPUT_TEXT inputText 값 저장 타입
 * @param RADIO_BOX radio 값 저장 타입
 * @param SELECT_BOX selectBox 값 저장 타입
 * @param CHECK_BOX checkBox 값 저장 타입
 * @param GRID_CHECKBOX gridCheckBox 값 저장 타입
 * @param CODE_BOOK 코드 북 저장 타입
 * @param VALID 조건 체크 저장 타입
 */
export enum UiType {
  INPUT_TEXT = 1,
  RADIO_BOX = 2,
  SELECT_BOX = 5,
  CHECK_BOX = 6,
  CHECK_BOX_GROUP = 8,
  BUTTON = 7,
  GRID_CHECKBOX = 10,
  CODE_BOOK = 20,
  VALID = 99,
}

export interface ICheckBox {
  id: string;
  text: string;
  isAll?: boolean;
}
