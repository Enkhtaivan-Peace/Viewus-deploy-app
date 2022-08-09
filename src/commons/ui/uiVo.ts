import { IUiAction } from "./uiR";

let initUi: Array<IUiAction> = [];
let removeUi: Array<IUiAction> = [];
let removeCode: NodeJS.Timeout | undefined;
let initCode: NodeJS.Timeout | undefined;
/**
 * ui 초기화시 한번에 호출되게 하기 위해 처리되는 로직
 * @returns
 */
export function getInit() {
  return initUi;
}

export function getRemove() {
  return removeUi;
}

/**
 * ui 초기화시 등록된 호출이 끝났을경우 초기화를 위해 호출됨
 */
export function resetInit() {
  initUi = [];
}
export function resetRemove() {
  removeUi = [];
}

/**
 * ui 초기화시 한번에 처리되게 등록하는 로직
 * @param value
 */
export function addInit(value: IUiAction, callBack?: () => void) {
  initUi.push(value);
  if (initCode !== undefined) {
    clearTimeout(initCode);
  }
  initCode = setTimeout(() => {
    if (initUi.length > 0 && callBack !== undefined) {
      callBack();
      initCode = undefined;
    }
  }, 100);
}

export function removeEnd(value: IUiAction, callBack?: () => void) {
  removeUi.push(value);
  if (removeCode !== undefined) {
    clearTimeout(removeCode);
  }
  removeCode = setTimeout(() => {
    if (removeUi.length > 0 && callBack !== undefined) {
      callBack();
      removeCode = undefined;
    }
  }, 100);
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
