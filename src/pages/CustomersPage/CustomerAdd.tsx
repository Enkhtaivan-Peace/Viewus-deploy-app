import React from "react";
import Form from "components/form/Form";
import { formFields } from "./customerFormFields";
import { IResAddCustomer } from "./store/customerVO";
import useCustomers from "./store/customersHook";
import { useNavigate } from "react-router-dom";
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
    <div>
      <Form fields={formFields} onSubmit={runAddCustomer} />
    </div>
  );
};

export default CustomerAdd;
