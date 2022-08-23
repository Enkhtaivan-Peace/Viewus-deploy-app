import React from "react";
import Form from "components/form/Form";
import { formFields } from "./customerFormFields";
import { IResAddCustomer } from "./store/customerVO";
import useCustomers from "./store/customersHook";
import { useNavigate } from "react-router-dom";
import { WhiteLayer } from "styles/components";
const CustomerAdd = () => {
  const navigate = useNavigate();
  const { addCustomer } = useCustomers();
  const runAddCustomer = async (addedCustomer: IResAddCustomer) => {
    const resCode = await addCustomer(addedCustomer);
    console.log("resCode ", resCode);
    if (resCode === 201) {
      navigate("/customers");
    }
    return;
  };
  return (
    <WhiteLayer>
      <Form title="사용자 등록" fields={formFields} onSubmit={runAddCustomer} />
    </WhiteLayer>
  );
};

export default CustomerAdd;
