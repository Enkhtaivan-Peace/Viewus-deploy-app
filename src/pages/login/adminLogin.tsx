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
  const InputListData = [
    {
      id: "id",
      label: "이메일",
      //   placeholder: "아이디를 입력하세요",
      target: passwordRef,
      value: id,
      setValue: setValue,
    },
    {
      id: "password",
      type: "password",
      label: "비밀번호",
      //   placeholder: "비밀번호를 입력하세요",
      refTarget: passwordRef,
      value: password,
      next: submitHandler,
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
        <InputTextRow>
          {InputListData.map((item, idx) => (
            <InputLabelText key={idx} {...item} />
          ))}
          <AdError>이메일 또는 비밀번호를 다시 확인 해주세요.</AdError>
          <Button
            type="submit"
            text="로그인"
            btnSize={ButtonSize.LOGIN}
            color={ButtonColor.LOGIN}
            ref={submitRef}
            // onClick={submitHandler}
          />
        </InputTextRow>
      </AdContent>
    </AdminContent>
  );
}
export default AdminLogin;
