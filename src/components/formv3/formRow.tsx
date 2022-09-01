import React, { FC } from "react";
import InputField from "./InputField";
import styled from "styled-components";
import { Position, Wrapper } from "styles/components";
import { CusText } from "components/ui/typography";
import { FontFamilyKIND } from "components/ComponentsType";
import { useFormContext } from "react-hook-form";
const FormRowWrapper = styled.div`
  width: auto;
  padding: 35px 43px 35px 0;
  margin: 5px 0;
  background: #f5f5f5;
`;
const Label = styled.label`
  display: flex;
  justify-content: flex-end;
  width: 136px;
  margin-right: 15px;
`;
const Desc = styled.label`
  display: flex;
  justify-content: flex-start;
  margin-left: 15px;
`;

interface IFormRow {
  inputName: string;
  label: string;
  desc?: string;
  inline?: boolean;
}
const FormRow: FC<IFormRow> = ({ inputName, label, desc }): JSX.Element => {
  const {
    formState: { isValid },
    getFieldState,
  } = useFormContext();
  return (
    <FormRowWrapper>
      <Wrapper column>
        <Wrapper>
          <Position>
            <Label>
              <CusText text={label} />
            </Label>
            <InputField inputName={inputName} />
            <Desc>
              <CusText text={desc!} size="sm" font={FontFamilyKIND.LIGHT} />
            </Desc>
          </Position>
        </Wrapper>
      </Wrapper>
    </FormRowWrapper>
  );
};

export default React.memo(FormRow);
