import React, { FC, useCallback, useEffect } from "react";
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
const Form: FC<FormProps> = ({
  fields,
  login,
  edit,
  defaultValue,
  onSubmit,
  children,
}) => {
  const { pageName } = useLayout();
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
    setValue,
    reset,
    formState: { errors },
  } = useForm<IFormValues>(validationRule);
  // const onSubmit: SubmitHandler<IFormValues> = data => console.log(data);

  // console.log(watch("name"));
  useEffect(() => {
    reset(defaultValue);
  }, [defaultValue]);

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
      setValue={setValue}
      errors={errors}
      edit={edit}
      // defaultValue={defaultValue}
    />
  );
};

export default React.memo(Form);
