import React, { FC, useCallback } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { FormProps, IFormValues } from "./type";
import useLayout from "components/layouts/hooks/useLayout";
import {
  userCreateFormVal,
  ppsaCreateFormVal,
  loginFormFormVal,
} from "./validation";
import LoginForm from "./LoginForm";
import GeneralForm from "./GeneralForm";
const Form: FC<FormProps> = ({ fields, login, children }) => {
  const { pageName } = useLayout();
  console.log("pageName", pageName);
  const checkFormValidationRule = useCallback(
    (pageName: string) => {
      if (pageName === "pp") {
        return ppsaCreateFormVal;
      }
      if (pageName === "customers") {
        return userCreateFormVal;
      }
      if (pageName === "login") {
        return loginFormFormVal;
      }
      return false;
    },
    [pageName]
  );

  const validationRule: any = checkFormValidationRule(pageName);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<IFormValues>(validationRule);
  const onSubmit: SubmitHandler<IFormValues> = data => console.log(data);

  console.log(watch("name"));
  if (login) {
    return (
      <LoginForm
        fields={fields}
        register={register}
        handleSubmit={handleSubmit}
        onSubmit={onSubmit}
        errors={errors}
      />
    );
  }
  return (
    <GeneralForm
      fields={fields}
      register={register}
      handleSubmit={handleSubmit}
      onSubmit={onSubmit}
      errors={errors}
    />
  );
};

export default Form;
