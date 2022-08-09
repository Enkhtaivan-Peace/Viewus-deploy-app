import React, { FC } from "react";
import { useNavigate } from "react-router-dom";
import { Row } from "react-grid-system";
import { useForm, SubmitHandler } from "react-hook-form";
import { FormProps, IFormValues } from "./type";
import FormRow from "./FormRow";
import Button from "components/ui/Button";
import useLayout from "components/layouts/hooks/useLayout";
import { ButtonType, ButtonSize, ButtonColor } from "components/ComponentsType";
import { FormMain, PageTitleWrapper, AdTitle, Ad, Buttons } from "./style";
import { userCreateFormVal } from "./validation";
import { Item, Wrapper, Position, Title } from "styles/components";

const Form: FC<FormProps> = ({ fields, children }) => {
  const navigate = useNavigate();

  const { checkPageName, pageName } = useLayout();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<IFormValues>(userCreateFormVal);
  const onSubmit: SubmitHandler<IFormValues> = data => console.log(data);

  console.log(watch("name"));
  return (
    <FormMain onSubmit={handleSubmit(onSubmit)}>
      <Wrapper
        padding="40px 52px 12px 45px"
        style={{ borderBottom: "1px solid #e0e0e0" }}
      >
        <Position yAxis="space-between">
          <Title size="lg" weight="medium">
            사용자 등록
          </Title>
          <Buttons>
            <Button
              kinds={ButtonType.NORMAL}
              btnSize={ButtonSize.CONTENT}
              color={ButtonColor.WHITE}
              thin={true}
              ellipsis={false}
              text="취소"
              onClick={() => navigate(-1)}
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
        {fields?.length > 0 &&
          fields.map((field, idx) => {
            return (
              <Item key={`form-row-${idx}`}>
                <FormRow
                  key={`form-row-${idx}`}
                  {...field}
                  register={register}
                  errors={errors}
                  watch={watch}
                />
              </Item>
            );
          })}
      </Wrapper>
    </FormMain>
  );
};

export default Form;
