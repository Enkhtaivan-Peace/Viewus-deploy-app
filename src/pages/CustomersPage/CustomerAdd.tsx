import React from "react";
import { useForm, FormProvider } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { IReqAddCustomer } from "./store/customerVO";
import useCustomers from "./store/customersHook";
import { useNavigate } from "react-router-dom";
import { WhiteLayer } from "styles/components";
import {
  FormBody,
  useFormHook,
  userformFields,
  userFormValidation,
} from "components/formv3";
type CustomerFormInputs = {
  user_name: string;
  email: string;
  password: string;
  passwordRepeat: string;
};
const CustomerAdd = () => {
  const navigate = useNavigate();
  const { addCustomer } = useCustomers();
  const runAddCustomer = async (addedCustomer: IReqAddCustomer) => {
    const { user_name, email, password } = addedCustomer;
    const resCode = await addCustomer({ user_name, email, password });
    if (resCode === 201) {
      navigate("/customers");
    }
    return;
  };
  const methods = useForm<CustomerFormInputs>({
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {},
    resolver: yupResolver(userFormValidation),
    context: undefined,
    criteriaMode: "firstError",
    shouldFocusError: true,
    shouldUnregister: false,
    shouldUseNativeValidation: false,
    delayError: undefined,
  });
  useFormHook(methods);
  return (
    <WhiteLayer>
      <FormProvider {...methods}>
        <FormBody callback={runAddCustomer} formFields={userformFields} />
      </FormProvider>
    </WhiteLayer>
  );
};

export default React.memo(CustomerAdd);
