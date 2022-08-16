import React from "react";
import Form from "components/form/Form";
import { formFields } from "./ppSaFormFields";

const PpSaEdit = () => {
  const fetchedCustomerData = {
    name: "edited pp name",
    domain: "edited@gmail.com",
    scrap_time: 30,
  };
  return <Form edit defaultValue={fetchedCustomerData} fields={formFields} />;
};

export default PpSaEdit;
