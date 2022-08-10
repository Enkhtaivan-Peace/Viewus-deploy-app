import React, { useRef, RefObject } from "react";
import Button from "components/ui/Button";
import useAuth from "./store/authHook";
import { useAlert } from "components/popup/popupHook";
import useInput, { IUseChangeParam, IUseInput } from "commons/hook/useInput";
import { ButtonColor, ButtonSize } from "components/ComponentsType";
import {
  AdminContent,
  AdContent,
  Add,
  ImgAD,
  InputTextRow,
  AdError,
  InputTextLine,
} from "styles/frontStyles";
import Form from "components/form/Form";

interface IInputTextProps {
  label: string;
  //   placeholder: string;
  id: string;
  type?: string;
  value?: string;
  target?: RefObject<HTMLInputElement | HTMLButtonElement>;
  refTarget?: RefObject<HTMLInputElement>;
  setValue?: (value: IUseChangeParam) => void;
  next?: (value: string) => void;
}

function InputLabelText(props: IInputTextProps): JSX.Element {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const values: IUseInput = useInput<HTMLInputElement | HTMLButtonElement>({
    id: props.id,
    type: props.type,
    // placeholder: props.placeholder,
    initalValue: props.value,
    onChangeHandler: props.setValue,
    target: props.target,
    next: props.next,
  });
  return (
    <InputTextRow>
      <label>{props.label}</label>
      <InputTextLine />
    </InputTextRow>
  );
}

let id = "";
let password = "";
function AdminLogin(): JSX.Element {
  const passwordRef = useRef<HTMLInputElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);

  const { login } = useAuth();
  const { alert } = useAlert();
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
  const submitHandler = async () => {
    const resultCode = await login(id, password);

    if (resultCode !== 200) {
      alert("아이디 혹은 비밀번호를 확인해주세요.");
    }
  };
  const loginFields = [
    {
      label: "이메일",
      name: "email",
      inputType: "text",
      required: true,
    },
    {
      label: "비밀번호",
      name: "password",
      inputType: "password",
      required: true,
    },
  ];
  return (
    <AdminContent>
      <AdContent>
        <ImgAD>
          <img src="./images/admin_login.png" />
          <Add>AD</Add>
        </ImgAD>
        <Form login fields={loginFields} />
      </AdContent>
    </AdminContent>
  );
}
export default AdminLogin;
