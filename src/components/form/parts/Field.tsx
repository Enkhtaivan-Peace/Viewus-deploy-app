import React from "react";
import styled from "styled-components";
import { InputProps } from "../type";
import { Input, Text, Position, Item } from "styles/components";
import SelectBox from "components/ui/SelectBox";

const MainInputWrapper = styled.div`
  position: relative;
`;
const Error = styled.div`
  position: absolute;
  bottom: -25px;
  left: 0;
  color: red;
  white-space: nowrap;
`;

const Field = ({
  name,
  inputType,
  label,
  register,
  setValue,
  required,
  selectOption,
  errors,
  login,
  edit,
  defaultValue,
  ...rest
}: InputProps) => {
  const checkInputRender = (inputType: string) => {
    if (inputType === "select")
      return (
        <SelectBox
          listDropStyle
          selectType={"id"}
          data={selectOption || []}
          placeholder={edit ? defaultValue : ""}
          value={edit ? defaultValue : ""}
          select={edit ? defaultValue : ""}
          {...rest}
          {...register(name)}
          // onChange={setValue}
        />
      );
    return (
      <Input
        {...register(name)}
        type={inputType}
        borderR={login ? 2 : 3}
        inputSize={login ? "300px" : "400px"}
        styleType={login ? "login" : ""}
        // defaultValue={edit ? defaultValue : ""}
      />
    );
  };
  return (
    <Position yAxis="flex-start" style={{ position: "relative" }}>
      <Item
        width={"120px"}
        style={login ? { position: "absolute", left: "-120px" } : {}}
      >
        <Text mgRight={15} align="right">
          {label}
        </Text>
      </Item>
      <MainInputWrapper>
        {checkInputRender(inputType!)}
        <Error>{login ? null : errors && errors[name]?.message}</Error>
      </MainInputWrapper>
    </Position>
  );
};

export default React.memo(Field);
