import React from "react";
import { useNavigate } from "react-router-dom";
import FormRow from "./formRow";
import Button from "components/ui/Button";
import { CusText } from "components/ui/typography";
import { Wrapper, Position } from "styles/components";
import FormRowInline from "./formRowInline";
import { FormMain, Buttons } from "./style";
import {
  ButtonType,
  ButtonSize,
  ButtonColor,
  FontFamilyKIND,
} from "components/ComponentsType";
import { useFormContext } from "react-hook-form";
interface IFormBody {
  callback: (data: any) => Promise<any>;
  formFields: Array<any>;
  edit?: boolean;
  defaultValue?: any;
}
const FormBody: React.FC<IFormBody> = ({
  edit,
  callback,
  formFields,
  defaultValue,
}): JSX.Element => {
  const navigate = useNavigate();
  const { handleSubmit } = useFormContext();
  return (
    <FormMain onSubmit={handleSubmit(callback)}>
      <Wrapper padding="34px 45px 12px" borderB>
        <Position yAxis="space-between" widthFull>
          <CusText text={"사용자 등록"} size="xl" font={FontFamilyKIND.BOLD} />
          <Buttons>
            <Button
              kinds={ButtonType.BORDER}
              btnSize={ButtonSize.CUSTOMER}
              color={ButtonColor.DARK}
              thin={true}
              ellipsis={false}
              text="취소"
              onClick={() => navigate(`/customers`)}
            />
            <Button
              type="submit"
              kinds={ButtonType.NORMAL}
              btnSize={ButtonSize.CUSTOMER}
              color={ButtonColor.CUSTOMER}
              thin={true}
              ellipsis={false}
              text="등록하기"
            />
          </Buttons>
        </Position>
      </Wrapper>
      <Wrapper column padding="10px 0">
        {formFields?.length > 0 &&
          formFields.map(
            ({ inputType, inputName, label, desc, inline }, idx) => {
              if (inline)
                return (
                  <FormRowInline
                    inputType={inputType}
                    key={"inline-" + idx}
                    edit={edit}
                    inputNames={["password", "passwordRepeat"]}
                  />
                );

              if (!inline && inputName !== "passwordRepeat")
                return (
                  <FormRow
                    key={idx}
                    desc={desc}
                    edit={edit}
                    label={label}
                    inputName={inputName}
                    inputType={inputType}
                    defaultValue={defaultValue}
                  />
                );
              return;
            }
          )}
      </Wrapper>
    </FormMain>
  );
};

export default FormBody;
