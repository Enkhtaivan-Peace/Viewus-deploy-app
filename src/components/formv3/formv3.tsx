import React, { FC, useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import { usercreateForm } from "./validation";
import Button from "components/ui/Button";
import { Wrapper, Position } from "styles/components";
import { CusText } from "components/ui/typography";
import { FormMain, Buttons } from "./style";
import FormRow from "./formRow";
import FormRowInline from "./formRowInline";
import {
  ButtonType,
  ButtonSize,
  ButtonColor,
  FontFamilyKIND,
} from "components/ComponentsType";
type FormInputs = {
  user_name: string;
  email: string;
  password: string;
  passwordRepeat: string;
};
interface IFormv3 {
  edit?: boolean;
  callback: (data: any) => Promise<any>;
  defaultValue?: any;
}
const Formv3: FC<IFormv3> = ({ callback, edit, defaultValue }): JSX.Element => {
  const navigate = useNavigate();
  const methods = useForm<FormInputs>({
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {},
    resolver: yupResolver(usercreateForm),
    context: undefined,
    criteriaMode: "firstError",
    shouldFocusError: true,
    shouldUnregister: false,
    shouldUseNativeValidation: false,
    delayError: undefined,
  });
  const {
    reset,
    handleSubmit,
    formState: { errors },
  } = methods;

  useEffect(() => {
    edit && reset(defaultValue);
  }, [defaultValue]);

  return (
    <FormProvider {...methods}>
      <FormMain onSubmit={handleSubmit(callback)}>
        <Wrapper padding="34px 45px 12px" borderB>
          <Position yAxis="space-between" widthFull>
            <CusText
              text={"사용자 등록"}
              size="xl"
              font={FontFamilyKIND.BOLD}
            />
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
          <FormRow
            inputName="user_name"
            label={"사용자 이름"}
            desc="한글, 영문 대소문자만 사용 가능합니다."
          />
          <FormRow
            inputName="email"
            label={"이메일 주소"}
            desc="글자(a-z), 숫자(0-9) 및 마침표(.)만 입력할 수 있습니다."
          />
          <FormRowInline inputNames={["password", "passwordRepeat"]} />
        </Wrapper>
      </FormMain>
    </FormProvider>
  );
};

export default React.memo(Formv3);
