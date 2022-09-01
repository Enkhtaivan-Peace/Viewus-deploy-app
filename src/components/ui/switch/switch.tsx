import { usePageContext } from "pages/pageCtx/PageContext";
import React, { FC, useEffect, useState } from "react";
import ReactSwitch from "react-switch";
import styled, { css } from "styled-components";

const CheckedText = styled.span`
  position: absolute;
  margin-left: 13px;
  margin-top: 6px;
  font-size: 8px;
  font-weight: 500;
  font-stretch: normal;
  font-style: normal;
  line-height: normal;
  text-align: center;
  color: #fff;
`;
const UncheckedText = styled.span`
  position: absolute;
  margin-left: 2px;
  margin-top: 7px;
  font-size: 8px;
  font-weight: 500;
  font-stretch: normal;
  font-style: normal;
  line-height: normal;
  text-align: center;
  color: #fff;
`;
interface ISwitch {
  name?: string;
  id?: string;
  value?: boolean;
  change?: (boolean: boolean) => void;
  disabled?: boolean;
}
const Switch = (props: ISwitch) => {
  const [value, setValue] = useState(props.value ? true : false);
  useEffect(() => {
    setValue(props.value ? true : false);
  }, [props.value]);
  return (
    <ReactSwitch
      id={props.id}
      uncheckedIcon={<UncheckedText>미사용</UncheckedText>}
      checkedIcon={<CheckedText>사용</CheckedText>}
      onChange={(checked, event, id) => {
        setValue(checked);

        if (props.change) {
          props.change(checked);
        }
      }}
      name={props.name}
      checked={value}
      onColor="#29baa9"
      offColor="#939393"
      width={54}
      height={22}
      handleDiameter={16}
    />
  );
};
export default Switch;
