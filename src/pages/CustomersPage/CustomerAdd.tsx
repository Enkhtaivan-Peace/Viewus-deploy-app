import React from "react";
import Form from "components/form/Form";

const CustomerAdd = () => {
  const formFields = [
    {
      inputType: "text",
      name: "name",
      label: "사용자 이름",
      required: true,
      descText: "한글, 영문 대소문자만 사용 가능합니다.",
    },
    {
      inputType: "email",
      name: "email",
      label: "이메일 주소",
      required: true,
      descText: "글자(a-z), 숫자(0-9) 및 마침표(.)만 입력할 수 있습니다.",
    },
    {
      inputType: "password",
      name: "password",
      label: "비밀번호 확인",
      required: true,
      descText:
        "공백없이 8~15글자의 영문 대소문자, 숫자, 일부 특수기호만을 조합해 만들어 주세요(사용가능한 특수기호 : !@#$%^&*()_+=><)",
    },
  ];

  return (
    <div>
      <Form fields={formFields} />
    </div>
  );
};

export default CustomerAdd;
