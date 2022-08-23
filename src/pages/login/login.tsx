import React, { useCallback, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { IUseChangeParam } from "commons/hook/useInput";
import useAuth from "./store/authHook";
import Form from "../../components/form/Form";
import styled from "styled-components";
export const AdminContent = styled.div`
  width: 100%;
  height: 100%;
`;
export const AdContent = styled.div`
  display: grid;
  justify-content: center;
  align-items: center;
  align-content: center;
  width: 100%;
  height: 100%;
`;
export const Add = styled.span`
  font-style: normal;
  font-weight: 700;
  font-size: 150px;
  line-height: 182px;
  color: #000000;
  margin-left: 8.4px;
`;
export const ImgAD = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 6.18rem;
`;
let id = "";
let password = "";
function Login(): JSX.Element {
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loginErr, setLoginErr] = useState<boolean>(false);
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
  const submitHandler = useCallback(async (data: any) => {
    const { email, password } = data;
    console.log(data);
    const resultCode = await login(email, password);
    console.log("resultcode:", resultCode);
    if (resultCode === 200 || resultCode === 204) {
      navigate("/content");
    } else {
      setLoginErr(true);
    }
  }, []);

  const onChangeInputVal = useCallback((e: IUseChangeParam) => {
    setValue(e);
    setLoginErr(false);
  }, []);

  const loginFields = useMemo(
    () => [
      {
        id: "id",
        label: "이메일",
        name: "email",
        inputType: "text",
        required: true,
        setValue: onChangeInputVal,
      },
      {
        id: "password",
        label: "비밀번호",
        name: "password",
        inputType: "password",
        required: true,
        setValue: onChangeInputVal,
      },
    ],
    []
  );

  return (
    <AdminContent>
      <AdContent>
        <ImgAD>
          <img src="./images/admin_login.png" />
          <Add>AD</Add>
        </ImgAD>
        <Form
          login
          loginErr={loginErr}
          fields={loginFields}
          onSubmit={submitHandler}
        />
      </AdContent>
    </AdminContent>
  );
}
export default Login;
