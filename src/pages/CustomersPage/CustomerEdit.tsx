import React, { useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Form from "components/form/Form";
import { formFields } from "./customerFormFields";
import useCustomers from "./store/customersHook";
import { IResEditCustomer } from "./store/customerVO";
const CustomersEdit = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { fetchCustomerById, customer, editCustomer } = useCustomers();
  useEffect(() => {
    if (id) fetchCustomerById(+id);
  }, [id]);

  const runEditCustomer = async (data: IResEditCustomer) => {
    const editedCustomer = {
      id: +id!,
      ...data,
    };
    const resCode = await editCustomer(editedCustomer);
    if (resCode === 200) {
      navigate("/customers");
    }
    return;
  };
  return (
    <Form
      edit
      defaultValue={customer}
      fields={formFields}
      onSubmit={runEditCustomer}
    />
  );
};

export default CustomersEdit;
