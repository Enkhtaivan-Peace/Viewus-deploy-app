import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";
import { ICommonsStore } from "..";
import { useSelectorEq } from "../store/common";
import {
  IUiAction,
  rdxSetUi,
  rdxTotalSetUi,
  rdxTotalRemoveUi,
  IUiActionValue,
} from "./uiR";
import {
  addInit,
  addUi,
  getInit,
  getRemove,
  getUi,
  ICheckBox,
  removeEnd,
  resetInit,
  resetRemove,
  resteUi,
  UiType,
} from "./uiVo";
import {
  IValid,
  useChangeValid,
  useChangeValue,
  useValid,
  validInput,
} from "./useValid";

/**
 * validation 초기화 (UiInputText 의 Validation 을 체크하기 위해선 선행되어야 한다)
 * 최상위 page 에서 선언되어 질것
 */
export const useInitUi = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  useEffect(() => {
    const init = getInit();
    if (init.length > 0) {
      dispatch(rdxTotalSetUi(init));
      resetInit();
    }
    return () => {
      // dispatch(rdxInitUi());
    };
  }, [location]);
};

export const useUiAction = (namespace?: string) => {
  const dispatch = useDispatch();
  const add = (type: UiType, key: string, value: IUiActionValue) => {
    addUi(
      {
        type: type,
        key: key,
        value: value,
      },
      namespace
    );
  };
  const commit = () => {
    const uiArr = getUi(namespace);
    if (uiArr && uiArr.length > 0) {
      dispatch(rdxTotalSetUi(uiArr));
      resteUi(namespace);
    }
  };
  return { add, commit };
};

export const useReset = () => {
  const { uiValid } = useSelectorEq((state: ICommonsStore) => ({
    uiValid: state.ui.validP,
  }));
  const dispatch = useDispatch();
  const resetTotal = (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    uiValue: { key: string; type: UiType; value: any; isAll?: boolean }[]
  ) => {
    const vArr: IUiAction[] = [];
    const temp = uiValue.map(item => {
      const v = uiValid[item.key];
      if (v) {
        const bo = validInput(v, item.value);
        vArr.push({
          key: item.key,
          type: UiType.VALID,
          display: bo,
          value: bo,
        });
      }
      return {
        key: item.key,
        type: item.type,
        isAll: item.isAll,
        value: item.value,
      };
    });
    dispatch(rdxTotalSetUi(vArr.concat(temp)));
  };
  return { resetTotal };
};

/**
 * UiInputText 에서 사용되어 지고 있으며
 * InputText 와 연결시켜 사용할수 있게 되어 있다
 * @param id
 * @param valid
 * @param callBack
 * @returns
 */
export const useInputText = (
  id: string,
  valid?: IValid<string>,
  init?: string,
  callBack?: (value?: string) => void
) => {
  const { inputTextValue } = useInputValue(id);
  const dispatch = useDispatch();
  useEffect(() => {
    addInit(
      {
        type: UiType.INPUT_TEXT,
        key: id,
        value: init ? init : inputTextValue ? inputTextValue : "",
      },
      () => {
        dispatch(rdxTotalSetUi(getInit()));
        resetInit();
      }
    );
    return () => {
      removeEnd({ type: UiType.INPUT_TEXT, key: id }, () => {
        dispatch(rdxTotalRemoveUi(getRemove()));
        resetRemove();
      });
    };
  }, []);
  const { changeValue } = useValid(
    id,
    valid,
    (value?: string) => {
      dispatch(rdxSetUi({ type: UiType.INPUT_TEXT, key: id, value: value }));
      if (callBack) {
        callBack(value);
      }
    },
    init ? init : inputTextValue ? inputTextValue : ""
  );
  return { inputTextValue, changeValue };
};

export const useInputValue = (id: string) => {
  const { inputTextValue } = useSelectorEq((state: ICommonsStore) => ({
    inputTextValue: state.ui.inputText[id],
  }));
  return { inputTextValue };
};

/**
 * 특정 로직에서 value 의 값을 바꾸고 싶을 때 예외 처리
 * InputText or UiInputText 에 연결시켜 외부에서 값을 변동하는 부분이 있을경우 사용
 * @param id
 * @returns
 */
export const useSetInput = (id: string) => {
  const dispatch = useDispatch();
  const { changeValue } = useChangeValue(id, (value?: string) => {
    dispatch(rdxSetUi({ type: UiType.INPUT_TEXT, key: id, value: value }));
  });
  return { changeValue };
};

/**
 * UiSelectBox 에서 사용되어 지고 있으며
 * SelectBox 와 연결시켜 사용할수 있게 되어 있다
 * @param id
 * @param valid
 * @returns
 */
export const useSelectBox = (
  id: string,
  valid?: IValid<string | number | undefined>,
  init?: string | number,
  callBack?: (value?: string | number, keyName?: string) => void
) => {
  const { selectValue } = useSelectorEq((state: ICommonsStore) => ({
    selectValue: state.ui.selectbox[id],
  }));
  const dispatch = useDispatch();
  useEffect(() => {
    addInit(
      {
        type: UiType.SELECT_BOX,
        key: id,
        value:
          init !== undefined
            ? init
            : selectValue !== undefined
            ? selectValue
            : undefined,
      },
      () => {
        dispatch(rdxTotalSetUi(getInit()));
        resetInit();
      }
    );
    return () => {
      removeEnd({ type: UiType.SELECT_BOX, key: id }, () => {
        dispatch(rdxTotalRemoveUi(getRemove()));
        resetRemove();
      });
    };
  }, []);
  const { changeValue } = useValid(
    id,
    valid,
    (value?: string | number, keyName?: string) => {
      dispatch(rdxSetUi({ type: UiType.SELECT_BOX, key: id, value: value }));
      if (callBack) {
        callBack(value, keyName);
      }
    },
    init !== undefined
      ? init
      : selectValue !== undefined
      ? selectValue
      : undefined
  );
  return { selectValue, changeValue };
};

/**
 * 예외적으로 값을 바꿨을 때 Valid 값이 명확하게 정의되는 경우 사용
 * SelectBox or UiSelectBox 에 연결시켜 외부에서 값을 변동하는 부분이 있을경우 사용
 * @param id
 */
export const useSetSelectBox = (id: string) => {
  const dispatch = useDispatch();
  const { changeValue } = useChangeValue(id, (value?: string | number) => {
    dispatch(rdxSetUi({ type: UiType.SELECT_BOX, key: id, value: value }));
  });
  return { changeValue };
};

export const useSelectBoxValue = (id: string) => {
  const { selectValue } = useSelectorEq((state: ICommonsStore) => ({
    selectValue: state.ui.selectbox[id],
  }));
  return { selectValue };
};

export const useCheckBox = (
  id: string, //name
  key: string, // id
  valid?: IValid<boolean | undefined>, //value
  init?: boolean,
  change?: (value?: boolean) => void
) => {
  const { checkValue, validP } = useSelectorEq((state: ICommonsStore) => ({
    checkValue: state.ui.checkBox[id],
    validP: state.ui.validP,
  }));
  const dispatch = useDispatch();
  const changeValid = useChangeValid();
  useEffect(() => {
    addInit(
      {
        type: UiType.CHECK_BOX,
        key: id,
        value: { key: key, value: init !== undefined ? init : false },
      },
      () => {
        dispatch(rdxTotalSetUi(getInit()));
        resetInit();
      }
    );
    return () => {
      removeEnd({ type: UiType.CHECK_BOX, key: id, value: key }, () => {
        dispatch(rdxTotalRemoveUi(getRemove()));
        resetRemove();
      });
    };
  }, []);
  const checkBoxValid = useValid(id + "_" + key, valid, (data?: boolean) => {
    if (checkValue) {
      const action: IUiAction[] = [];
      if (key !== "isAll") {
        const keyAr = Object.keys(checkValue).filter(
          ikey => ikey !== "isAll" && ikey !== key
        );
        const cFalse = keyAr.filter(ikey => !checkValue[ikey]);
        action.push({
          type: UiType.CHECK_BOX,
          key: id,
          value: { key: key, value: data! },
        });
        if (
          cFalse.length === 0 &&
          Object.keys(checkValue).indexOf("isAll") !== -1
        ) {
          action.push({
            type: UiType.CHECK_BOX,
            key: id,
            value: { key: "isAll", value: data! },
          });
        }
      } else {
        Object.keys(checkValue).forEach(ikey => {
          action.push({
            type: UiType.CHECK_BOX,
            key: id,
            value: { key: ikey, value: data! },
          });
          if (ikey !== "isAll") {
            const vkey = id + "_" + ikey;
            if (validP[vkey]) {
              action.push(changeValid(vkey, validP[vkey], true));
            }
          }
        });
      }
      dispatch(rdxTotalSetUi(action));
    }
  });
  const changeValue = (value?: boolean) => {
    checkBoxValid.changeValue(value);
    if (change) {
      change(value);
    }
  };
  return { checkValue: checkValue ? checkValue[key] : false, changeValue };
};

export const useSetCheckbox = (id: string, key: string) => {
  const dispatch = useDispatch();
  const { changeValue } = useChangeValue(id + "_" + key, (value?: boolean) => {
    dispatch(
      rdxSetUi({
        type: UiType.CHECK_BOX,
        key: id,
        value: { key: key, value: value! },
      })
    );
  });

  return { changeValue };
};

export const useCheckboxObjValue = (id: string) => {
  const { checkboxObjValue } = useSelectorEq((state: ICommonsStore) => ({
    checkboxObjValue: state.ui.checkBox[id] ? state.ui.checkBox[id] : null,
  }));

  return { checkboxObjValue };
};

export const useCheckboxValue = (id: string, key: string) => {
  const { checkboxValue } = useSelectorEq((state: ICommonsStore) => ({
    checkboxValue: state.ui.checkBox[id] ? state.ui.checkBox[id][key] : false,
  }));

  return { checkboxValue };
};

/**
 *
 * @param id
 * @param valid
 * @param list
 * @returns
 */
export const useCheckBoxGroup = (
  id: string,
  valid?: IValid<{ isAll: boolean; value?: Array<string> }>,
  list?: ICheckBox[]
) => {
  const { checkValue } = useSelectorEq((state: ICommonsStore) => ({
    checkValue: state.ui.checkBoxGoup[id],
  }));
  const dispatch = useDispatch();
  useEffect(() => {
    addInit(
      {
        type: UiType.CHECK_BOX_GROUP,
        key: id,
        isAll: true,
        value: list?.filter(i => !i.isAll).map(i => i.id),
      },
      () => {
        dispatch(rdxTotalSetUi(getInit()));
        resetInit();
      }
    );
    return () => {
      removeEnd({ type: UiType.CHECK_BOX_GROUP, key: id }, () => {
        dispatch(rdxTotalRemoveUi(getRemove()));
        resetRemove();
      });
    };
  }, []);
  const checkBoxValid = useValid(
    id,
    valid,
    (data: { isAll: boolean; value?: Array<string> }) => {
      dispatch(
        rdxSetUi({
          type: UiType.CHECK_BOX_GROUP,
          key: id,
          isAll: data.isAll,
          value: data.value,
        })
      );
    }
  );
  const changeValue = (isAll: boolean, value?: string[]) => {
    if (isAll) {
      checkBoxValid.changeValue({
        isAll: isAll,
        value: list!.filter(i => !i.isAll).map(i => i.id),
      });
    } else {
      checkBoxValid.changeValue({ isAll, value });
    }
  };
  return { checkValue: checkValue ? checkValue.value : [], changeValue };
};

export const useSetCheckBoxGroup = (id: string, list?: ICheckBox[]) => {
  const dispatch = useDispatch();

  const checkBoxValid = useChangeValue(
    id,
    (data: { isAll: boolean; value?: Array<string> }) => {
      dispatch(
        rdxSetUi({
          type: UiType.CHECK_BOX_GROUP,
          key: id,
          isAll: data.isAll,
          value: data.value,
        })
      );
    }
  );
  const changeValue = (isAll: boolean, value?: string[]) => {
    if (isAll) {
      checkBoxValid.changeValue({
        isAll: isAll,
        value: list!.filter(i => !i.isAll).map(i => i.id),
      });
    } else {
      checkBoxValid.changeValue({ isAll, value });
    }
  };
  return { changeValue };
};

export const useRadio = (
  id: string,
  valid?: IValid<string | number | undefined>,
  init?: string | number | boolean,
  callBack?: (value?: string | number) => void
) => {
  const { checkValue } = useSelectorEq((state: ICommonsStore) => ({
    checkValue: state.ui.radioBox[id],
  }));
  const dispatch = useDispatch();
  useEffect(() => {
    addInit(
      {
        type: UiType.RADIO_BOX,
        key: id,
        value: init,
      },
      () => {
        dispatch(rdxTotalSetUi(getInit()));
        resetInit();
      }
    );
    return () => {
      removeEnd({ type: UiType.RADIO_BOX, key: id }, () => {
        dispatch(rdxTotalRemoveUi(getRemove()));
        resetRemove();
      });
    };
  }, []);

  const { changeValue } = useValid(id, valid, (value?: string | number) => {
    dispatch(rdxSetUi({ type: UiType.RADIO_BOX, key: id, value: value }));
    if (callBack) {
      callBack(value);
    }
  });
  return { checkValue, changeValue };
};

export const useRadioValue = (id: string) => {
  const { checkValue } = useSelectorEq((state: ICommonsStore) => ({
    checkValue: state.ui.radioBox[id],
  }));
  return { checkValue };
};

export const useSetRadio = (id: string) => {
  const dispatch = useDispatch();
  const { changeValue } = useChangeValue(id, (value?: string | number) => {
    dispatch(rdxSetUi({ type: UiType.RADIO_BOX, key: id, value: value }));
  });
  return { changeValue };
};

// export const useCodebook = (id: string, init?: Array<any>) => {
//   const { codebookData } = useSelectorEq((state: State) => ({
//     codebookData: state.ui.codebook[id],
//   }));
//   const dispatch = useDispatch();

//   useEffect(() => {
//     dispatch(rdxSetUi({ type: UiType.CODE_BOOK, key: id, value: init }));
//     return () => {
//       dispatch(rdxRemoveUi({ type: UiType.CODE_BOOK, key: id }));
//     };
//   }, []);
//   return { codebookData };
// };

export const useButton = (
  id: string,
  valid?: IValid<boolean>,
  init?: boolean,
  callBack?: (value?: boolean) => void
) => {
  const { buttonValue } = useButtonValue(id);
  const dispatch = useDispatch();
  useEffect(() => {
    addInit(
      {
        type: UiType.BUTTON,
        key: id,
        value: init,
      },
      () => {
        dispatch(rdxTotalSetUi(getInit()));
        resetInit();
      }
    );
    return () => {
      removeEnd({ type: UiType.BUTTON, key: id }, () => {
        dispatch(rdxTotalRemoveUi(getRemove()));
        resetRemove();
      });
    };
  }, []);

  const { changeValue } = useValid(id, valid, (value?: boolean) => {
    dispatch(rdxSetUi({ type: UiType.BUTTON, key: id, value: value }));
    if (callBack) {
      callBack(value);
    }
  });
  return { buttonValue, changeValue };
};

export const useButtonValue = (id: string) => {
  const { buttonValue } = useSelectorEq((state: ICommonsStore) => ({
    buttonValue: state.ui.button[id],
  }));
  return { buttonValue };
};

export const useSetButton = (id: string) => {
  const dispatch = useDispatch();
  const { changeValue } = useChangeValue(id, (value?: boolean) => {
    dispatch(rdxSetUi({ type: UiType.BUTTON, key: id, value: value }));
  });
  return { changeValue };
};
