import React, { useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import useInput, { IUseChangeParam, IUseInput } from "commons/hook/useInput";
import { useAlert } from "components/popup/popupHook";
import useAuth from "./store/authHook";
import { AdContent, Add, AdminContent, ImgAD } from "../../styles/frontStyles";
import Form from "../../components/form/Form";

let id = "";
let password = "";

function Login(): JSX.Element {
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const { login } = useAuth();
  const { alert } = useAlert();
  const navigate = useNavigate();
  const setValue = (e: IUseChangeParam) => {
    switch (e.id) {
      case "id":
        id = e.value || "";
        break;
      case "password":
        password = e.value || "";
        break;
    }
  };

  const runlogin = async (data: any) => {
    const { email, password } = data;

    try {
      const resultCode = await login(email, password);
      navigate("/");
    } catch (err) {
      alert("아이디 혹은 비밀번호를 확인해주세요.....");
    }
    // if (resultCode !== 200) {
    // }
  };

  const loginFields = [
    {
      id: "id",
      label: "이메일",
      name: "email",
      inputType: "text",
      required: true,
      setValue: setValue,
    },
    {
      id: "password",
      label: "비밀번호",
      name: "password",
      inputType: "password",
      required: true,
      onSubmit: runlogin,
      setValue: setValue,
    },
  ];

  return (
    <AdminContent>
      <AdContent>
        <ImgAD>
          <img src="./images/admin_login.png" />
          <Add>AD</Add>
        </ImgAD>
        <Form
          login
          isSuccess={isSuccess}
          fields={loginFields}
          onSubmit={runlogin}
        />
      </AdContent>
    </AdminContent>
  );
}
export default Login;
