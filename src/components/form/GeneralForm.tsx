import React, { FC } from "react";
import { useNavigate } from "react-router-dom";
import Button from "components/ui/Button";
import FormRow from "./FormRow";
import { CusText } from "components/ui/typography";
import { FormProps } from "./type";
import {
  ButtonType,
  ButtonSize,
  ButtonColor,
  FontFamilyKIND,
} from "components/ComponentsType";
import { Buttons, FormMain } from "./style";
import { Item, Wrapper, Position } from "styles/components";
const GeneralForm: FC<FormProps> = ({
  backUrl,
  title,
  edit,
  fields,
  errors,
  register,
  setValue,
  watch,
  handleSubmit,
  onSubmit,
  defaultValue,
}) => {
  const navigate = useNavigate();
  return (
    <FormMain onSubmit={handleSubmit(onSubmit)}>
      <Wrapper padding="34px 45px 12px" borderB>
        <Position yAxis="space-between" widthFull>
          <CusText text={title!} size="xl" font={FontFamilyKIND.BOLD} />
          <Buttons>
            <Button
              kinds={ButtonType.BORDER}
              btnSize={ButtonSize.CUSTOMER}
              color={ButtonColor.DARK}
              thin={true}
              ellipsis={false}
              text="취소"
              onClick={() => navigate(`${backUrl}`)}
            />
            <Button
              type="submit"
              kinds={ButtonType.NORMAL}
              btnSize={ButtonSize.CUSTOMER}
              color={ButtonColor.CUSTOMER}
              thin={true}
              ellipsis={false}
              text="등록하기"
              onClick={() => setValue()}
            />
          </Buttons>
        </Position>
      </Wrapper>
      <Wrapper column padding="10px 0">
        {fields?.length > 0 &&
          fields.map((field: any, idx: number) => {
            return (
              <Item key={`form-row-${idx}`}>
                <FormRow
                  key={`form-row-${idx}`}
                  {...field}
                  register={register}
                  setValue={setValue}
                  errors={errors}
                  watch={watch}
                  edit={edit}
                  defaultValue={defaultValue && defaultValue[field?.name]}
                />
              </Item>
            );
          })}
      </Wrapper>
    </FormMain>
  );
};

export default React.memo(GeneralForm);
