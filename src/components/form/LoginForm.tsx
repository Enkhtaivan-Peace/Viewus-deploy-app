import React, { FC } from "react";
import styled from "styled-components";
import { Path } from "react-hook-form";
import { Wrapper, Position } from "styles/components";
import { ButtonSize, ButtonColor } from "components/ComponentsType";
import { FormMain } from "./style";
import Button from "components/ui/Button";
import { FormProps } from "./type";
import { IFormValues } from "./type";
import { Field } from "./parts";
import { useSelector } from "react-redux";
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
  handleSubmit,
  onSubmit,
  isSuccess,
}) => {
  const popup = useSelector((state: any) => state.popups.popup?.alert?.data);
  console.log("popup", popup);

  return (
    <FormMain onSubmit={handleSubmit(onSubmit)}>
      <Wrapper>
        <Position width="100%">
          <Wrapper column>
            {fields?.length > 0 &&
              fields.map(
                ({ inputType, label, name, required, ...rest }, idx) => (
                  <Position key={idx} margin="0 0 9px 0">
                    <Field
                      login
                      inputType={inputType}
                      label={label}
                      name={name as Path<IFormValues>}
                      required={required!}
                      register={register}
                      errors={errors}
                      {...rest}
                    />
                  </Position>
                )
              )}
            <Position>
              <Relative>
                <Error>
                  {Object.values(errors)?.length > 0 &&
                    "이메일 또는 비밀번호를 다시 확인 해주세요."}
                </Error>
                <Error>{popup}</Error>
                <Button
                  type="submit"
                  text="로그인"
                  btnSize={ButtonSize.LOGIN}
                  color={ButtonColor.LOGIN}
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
