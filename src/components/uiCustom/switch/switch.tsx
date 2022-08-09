import React, { FC, useState } from "react";
import ReactSwitch from "react-switch";
import styled, { css } from "styled-components";

const CheckedText = styled.span`
  position: absolute;
  margin-left: 13px;
  margin-top: 5px;
  font-family: Inter;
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
  margin-top: 5px;
  font-family: Inter;
  font-size: 8px;
  font-weight: 500;
  font-stretch: normal;
  font-style: normal;
  line-height: normal;
  text-align: center;
  color: #fff;
`;
const Switch = (props: any) => {
  const [value, setValue] = useState(props.value ? true : false);
  return (
    <ReactSwitch
      uncheckedIcon={<UncheckedText>미사용</UncheckedText>}
      checkedIcon={<CheckedText>사용</CheckedText>}
      onChange={(checked, event) => {
        setValue(checked);
      }}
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
