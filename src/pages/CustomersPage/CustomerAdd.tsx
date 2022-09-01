import React from "react";
import { IReqAddCustomer } from "./store/customerVO";
import useCustomers from "./store/customersHook";
import { useNavigate } from "react-router-dom";
import { WhiteLayer } from "styles/components";
import Formv3 from "components/formv3/formv3";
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
  return (
    <WhiteLayer>
      <Formv3 callback={runAddCustomer} />
    </WhiteLayer>
  );
};

export default React.memo(CustomerAdd);
