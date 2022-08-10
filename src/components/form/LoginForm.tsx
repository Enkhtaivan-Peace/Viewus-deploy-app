import React, { FC } from "react";
import styled from "styled-components";
import { Path } from "react-hook-form";
import { Item, Wrapper, Position, Title } from "styles/components";
import { ButtonType, ButtonSize, ButtonColor } from "components/ComponentsType";
import { FormMain } from "./style";
import Button from "components/ui/Button";
import { useNavigate } from "react-router-dom";
import { FormProps } from "./type";
import { IFormValues } from "./type";
import { Field } from "./parts";
const Error = styled.div`
  position: absolute;
  top: 0px;
  left: 0;
  color: red;
`;
const Relative = styled.div`
  position: relative;
`;

const LoginForm: FC<FormProps> = ({
  fields,
  errors,
  register,
  watch,
  handleSubmit,
  onSubmit,
}) => {
  return (
    <FormMain onSubmit={handleSubmit(onSubmit)}>
      <Wrapper padding="10px 40px">
        <Position>
          <Wrapper column>
            {fields?.length > 0 &&
              fields.map(({ inputType, label, name, required }, idx) => (
                <Wrapper key={idx} padding="10px 0">
                  <Field
                    login
                    inputType={inputType}
                    label={label}
                    name={name as Path<IFormValues>}
                    required={required!}
                    register={register}
                    errors={errors}
                  />
                </Wrapper>
              ))}
            <Position>
              <Relative>
                <Error>
                  {Object.values(errors)?.length > 0 &&
                    "이메일 또는 비밀번호를 다시 확인 해주세요."}
                </Error>
                <Button
                  type="submit"
                  text="로그인"
                  btnSize={ButtonSize.LOGIN}
                  color={ButtonColor.LOGIN}
                  width="400px"
                  // onClick={submitHandler}
                />
              </Relative>
            </Position>
          </Wrapper>
        </Position>
      </Wrapper>
    </FormMain>
  );
};

export default LoginForm;
