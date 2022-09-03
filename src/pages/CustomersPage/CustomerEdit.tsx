import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm, FormProvider } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import useCustomers from "./store/customersHook";
import { IReqEditCustomer } from "./store/customerVO";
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
const CustomersEdit = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { fetchCustomerById, customer, editCustomer } = useCustomers();
  useEffect(() => {
    if (id) fetchCustomerById(+id);
  }, [id]);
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
  useFormHook(methods, true, customer);

  const runEditCustomer = async (data: IReqEditCustomer) => {
    const editedCustomer = {
      id: +id!,
      ...data,
    };
    const resCode = await editCustomer(editedCustomer);
    if (resCode === 200) navigate("/customers");
    return;
  };
  return (
    <WhiteLayer>
      <FormProvider {...methods}>
        <FormBody edit callback={runEditCustomer} formFields={userformFields} />
      </FormProvider>
    </WhiteLayer>
  );
};

export default React.memo(CustomersEdit);
