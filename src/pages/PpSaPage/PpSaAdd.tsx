import React from "react";
import SelectBox from "components/ui/SelectBox";
import Form from "components/form/Form";

const PpSaAdd = () => {
  const formFields = [
    {
      inputType: "text",
      name: "name",
      label: "PP사 이름",
      required: true,
      descText: "한글, 영문 대소문자만 사용 가능합니다.",
    },
    {
      inputType: "text",
      name: "domain",
      label: "도메인 주소",
      required: true,
      descText: "글자(a-z), 숫자(0-9) 및 마침표(.)만 입력할 수 있습니다.",
    },
    {
      inputType: "select",
      name: "contentTime",
      selectOption: ["1 цаг", "2 цаг", "3 цаг", "4 цаг"],
      label: "콘텐츠 크롤링",
      required: true,
    },
  ];
  return <Form fields={formFields} />;
};

export default PpSaAdd;
