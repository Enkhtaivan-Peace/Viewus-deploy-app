import React, { FC } from "react";
import { CusText } from "components/ui/typography";
import { useFormContext } from "react-hook-form";
import styled from "styled-components";
const InputErrorWrapper = styled.div`
  position: absolute;
  bottom: -25px;
  left: 0;
  text-overflow: nowrap;
`;
interface IInputError {
  inputName: string;
}
const InputError: FC<IInputError> = ({ inputName }): JSX.Element => {
  const {
    formState: { errors },
  } = useFormContext();
  return (
    <InputErrorWrapper>
      {errors && errors[inputName] && (
        <CusText text={errors[inputName]!.message as string} color="red" />
      )}
    </InputErrorWrapper>
  );
};

export default React.memo(InputError);
