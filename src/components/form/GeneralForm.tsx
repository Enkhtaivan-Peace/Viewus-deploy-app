import React, { FC } from "react";
import { Item, Wrapper, Position, Title } from "styles/components";
import { ButtonType, ButtonSize, ButtonColor } from "components/ComponentsType";
import FormRow from "./FormRow";
import { Buttons, FormMain } from "./style";
import Button from "components/ui/Button";
import { useNavigate } from "react-router-dom";
import { FormProps } from "./type";
const GeneralForm: FC<FormProps> = ({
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
      <Wrapper
        padding="40px 52px 12px 45px"
        style={{ borderBottom: "1px solid #e0e0e0" }}
      >
        <Position yAxis="space-between" width="100%">
          <Title size="lg" weight="medium">
            {title}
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
