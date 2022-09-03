import React, { FC } from "react";
import FormRow from "./formRow";
import styled from "styled-components";
const FormRowInlineWrapper = styled.div`
  display: flex;
  @media (max-width: 1500px) {
    input {
      width: auto;
    }
  }
  /* @media (max-width: 920px) {
    flex-direction: column;
    input {
      width: 400px;
    }
  } */
`;
interface IFormRowInline {
  inputNames: Array<string>;
  inputType: string;
  edit?: boolean;
}
const FormRowInline: FC<IFormRowInline> = ({
  inputNames,
  inputType,
  edit,
}): JSX.Element => {
  return (
    <FormRowInlineWrapper>
      <FormRow
        edit={edit}
        inputType={inputType}
        inputName={inputNames[0]}
        label={"비밀번호"}
      />
      <FormRow
        edit={edit}
        inputType={inputType}
        inputName={inputNames[1]}
        label={"비밀번호 확인"}
        desc="공백없이 8~15글자의 영문 대소문자, 숫자, 일부 특수기호만을 조합해 만들어 주세요 (사용가능한 특수기호 : !@#$%^&*()_+=><)"
      />
    </FormRowInlineWrapper>
  );
};
export default FormRowInline;
