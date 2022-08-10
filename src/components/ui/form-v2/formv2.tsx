import React from "react";
import { useSelector } from "react-redux";
import { UiInputText } from "../InputText";
import { UiSelectBox } from "../SelectBox";
import { ValidType } from "commons/ui/useValid";
import InputPassword from "../InputPassword";
import Button from "../Button";
const Formv2 = () => {
  const rdxState = useSelector((state: any) => state);
  const input = rdxState.ui.inputText;
  const select = rdxState.ui.selectbox;
  // for (const val in obj) {
  //   console.log(obj[val]);
  // }
  return (
    <>
      <UiSelectBox id={"1"} data={["ad1", "ad2"]} />
      <UiInputText id="1" valid={{ type: ValidType.TEXT }} />
      <InputPassword />
      <Button text="Click here" onClick={() => console.log(input, select)} />
    </>
  );
};

export default Formv2;
