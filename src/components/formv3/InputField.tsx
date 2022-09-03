import { ListType } from "components/ComponentsType";
import React, { FC } from "react";
import { useFormContext } from "react-hook-form";
import styled from "styled-components";
import { Input } from "styles/components";
import InputError from "./InputError";

const InputFieldWrapper = styled.div`
  position: relative;
`;
interface IFormRow {
  inputName: string;
}
const InputField: FC<IFormRow> = ({ inputName }): JSX.Element => {
  const { register } = useFormContext();

  return (
    <InputFieldWrapper>
      <Input
        inputSize="400px"
        styleType={ListType.LOGIN}
        {...register(inputName)}
      />
      <InputError inputName={inputName} />
    </InputFieldWrapper>
  );
};

export default InputField;
