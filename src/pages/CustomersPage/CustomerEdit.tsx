import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useCustomers from "./store/customersHook";
import { IReqEditCustomer } from "./store/customerVO";
import { WhiteLayer } from "styles/components";
import Formv3 from "components/formv3/formv3";
const CustomersEdit = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { fetchCustomerById, customer, editCustomer } = useCustomers();
  useEffect(() => {
    if (id) fetchCustomerById(+id);
  }, [id]);

  const runEditCustomer = async (data: IReqEditCustomer) => {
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
    <WhiteLayer>
      <Formv3 edit defaultValue={customer} callback={runEditCustomer} />
    </WhiteLayer>
  );
};

export default React.memo(CustomersEdit);
