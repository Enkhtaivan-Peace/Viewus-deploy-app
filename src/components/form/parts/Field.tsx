import React from "react";
import styled from "styled-components";
import { InputProps } from "../type";
import { Input, Text } from "styles/components";
import Select from "./Select";

const InputLabel = styled.label`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  height: 100%;
`;
const MainInputWrapper = styled.div`
  position: relative;
`;
const Error = styled.div`
  position: absolute;
  bottom: -25px;
  left: 0;
  color: red;
`;
const Field = ({
  name,
  inputType,
  label,
  register,
  required,
  errors,
}: InputProps) => {
  function checkInputRender(inputType: string) {
    if (inputType === "select") return <Select />;
    return <Input inputSize="400px" type={inputType} {...register(name)} />;
  }
  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      <div style={{ width: "120px" }}>
        <Text style={{ marginRight: 15 }} align="right">
          {label}
        </Text>
      </div>
      <div>
        <MainInputWrapper>
          {checkInputRender(inputType!)}
          <Error>{errors && errors[name]?.message}</Error>
        </MainInputWrapper>
      </div>
    </div>
  );
};

export default React.memo(Field);
