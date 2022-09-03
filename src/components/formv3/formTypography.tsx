import React from "react";
import styled from "styled-components";
import { CusText } from "components/ui/typography";
import { FontFamilyKIND } from "components/ComponentsType";

const Label = styled.label`
  display: flex;
  justify-content: flex-end;
  width: 136px;
  margin-right: 15px;
`;
interface IFormTypograph {
  text?: string;
}
export const FormLabel: React.FC<IFormTypograph> = ({ text }): JSX.Element => {
  return (
    <Label>
      <CusText text={text!} />
    </Label>
  );
};

const Desc = styled.label`
  display: flex;
  justify-content: flex-start;
  margin-left: 15px;
`;
export const FormDesc: React.FC<IFormTypograph> = ({ text }): JSX.Element => {
  return (
    <Desc>
      <CusText text={text!} size="sm" font={FontFamilyKIND.LIGHT} />
    </Desc>
  );
};
