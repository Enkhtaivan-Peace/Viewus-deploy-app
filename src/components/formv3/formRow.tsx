import React, { FC } from "react";
import InputField from "./InputField";
import styled from "styled-components";
import { Position, Wrapper } from "styles/components";
import { FormLabel, FormDesc } from "./formTypography";
import SelectBox from "components/ui/SelectBox";
import { selectOption } from "./formFields";
import { useFormContext } from "react-hook-form";
const FormRowWrapper = styled.div`
  width: auto;
  padding: 35px 43px 35px 0;
  margin: 5px 0;
  background: #f5f5f5;
`;

interface IFormRow {
  label: string;
  desc?: string;
  inline?: boolean;
  inputName: string;
  inputType: string;
  edit?: boolean;
  defaultValue?: any;
}
const FormRow: FC<IFormRow> = ({
  inputType,
  inputName,
  label,
  desc,
  edit,
  defaultValue,
  ...rest
}): JSX.Element => {
  const { register } = useFormContext();
  console.log(`inputName=========>`, inputName);
  const renderInputField = (inputType: string): JSX.Element => {
    switch (inputType) {
      case "text":
        return <InputField inputName={inputName} />;
      case "select":
        return (
          <>SelectBox</>
          // <SelectBox
          //   displayId="label"
          //   valueId="value"
          //   inputName={inputName}
          //   listDropStyle
          //   selectType={"id"}
          //   data={selectOption}
          //   edit={edit}
          //   // placeholder={edit ? selectOption[0].label : ""}
          //   // value={edit ? defaultValue.scrap_time : ""}
          //   select={edit ? defaultValue.scrap_time : ""}
          //   // {...rest}
          //   register={register}
          // />
        );
      default:
        return <></>;
    }
  };
  return (
    <FormRowWrapper>
      <Wrapper column>
        <Wrapper>
          <Position>
            <FormLabel text={label} />
            {renderInputField(inputType)}
            <FormDesc text={desc!} />
          </Position>
        </Wrapper>
      </Wrapper>
    </FormRowWrapper>
  );
};

export default React.memo(FormRow);
