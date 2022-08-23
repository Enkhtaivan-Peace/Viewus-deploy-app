import React from "react";
import SelectBox from "components/ui/SelectBox";
import Form from "components/form/Form";
import { formFields } from "./ppSaFormFields";
import usePPsa from "./store/ppsaHook";
import { WhiteLayer } from "styles/components";
const PpSaAdd = () => {
  const { addedPPsa } = usePPsa();
  const addPPsa = async (data: any) => {
    const { name, domain, scrap_time } = data;
    try {
      const resultCode = await addedPPsa(name, domain, scrap_time);
    } catch (err) {
      console.log("aldaa");
    }
  };
  return (
    <WhiteLayer>
      <Form title="PP사 등록" onSubmit={addPPsa} fields={formFields} />
    </WhiteLayer>
  );
};

export default PpSaAdd;
