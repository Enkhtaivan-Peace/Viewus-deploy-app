import React from "react";
import Form from "components/form/Form";
import { formFields } from "./ppSaFormFields";
import { useLocation, useNavigate } from "react-router-dom";
import usePPsa from "./store/ppsaHook";
import { useSelector } from "react-redux";
import { State } from "store";
import { WhiteLayer } from "styles/components";
interface IPpsaEdit {
  id: number;
  name: string;
  domain: string;
  scrap_time: number;
}
const PpSaEdit = () => {
  const { editedPPsa } = usePPsa();
  const location = useLocation();
  const { domain, name, scrap_time } = location.state as IPpsaEdit;
  const navigate = useNavigate();
  const editPPsa = async (data: any) => {
    const { name, domain, scrap_time } = data;
    const { id } = location.state as IPpsaEdit;
    console.log(id, name, domain, scrap_time);
    const resultCode = await editedPPsa(id, name, domain, scrap_time);
    if (resultCode === 200) {
      navigate(-1);
    }
  };
  return (
    <WhiteLayer>
      <Form
        onSubmit={editPPsa}
        edit
        title="PP사 등록"
        defaultValue={{
          name,
          domain,
          scrap_time,
        }}
        fields={formFields}
      />
    </WhiteLayer>
  );
};

export default PpSaEdit;
