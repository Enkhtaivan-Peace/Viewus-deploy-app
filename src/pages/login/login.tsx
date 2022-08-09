import React, { useRef, RefObject } from "react";
import styled from "styled-components";
import useInput, { IUseChangeParam, IUseInput } from "commons/hook/useInput";
import { useAlert } from "components/popup/popupHook";
import { Input, Title } from "styles/components";
import useAuth from "./store/authHook";
import Button from "components/ui/Button";
import { ButtonColor, ButtonSize } from "components/ComponentsType";

const AuthContainer = styled.section`
  position: relative;
  height: 100%;
  min-height: 940px;
`;

const LoginFromWrapper = styled.div`
  position: relative;
  min-height: 100%;
  background-color: #5a5a5a;
`;

const LoginForm = styled.div`
  overflow: hidden;
  display: flex;
  position: absolute;
  top: calc(50% - 100vh);
  left: calc(50% - 100vw);
  width: 1260px;
  height: 780px;
  border-radius: 15px;
  background-color: #fff;
  box-shadow: 2px 10px 40px 0 rgba(0, 0, 0, 0.25);
  transform: translate(-50%, -47%) translate(100vw, 100vh);
`;

const LoginFormBox = styled.div`
  display: flex;
`;

const BgBox = styled(LoginFormBox)`
  position: relative;
  width: 55%;
  background: url("/images/bg/bg_login.png") no-repeat left center;
  background-size: cover;
  & img {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 160px;
    height: 124px;
    margin-top: -62px;
    margin-left: -80px;
  }
`;

const FormBox = styled(LoginFormBox)`
  width: 45%;
  padding: 0 70px;
  flex-direction: column;
`;

const LoginTitle = styled(Title)`
  margin: 110px 0 60px 0;
`;

const InputTextRow = styled.p`
  display: block;
  position: relative;
  padding-bottom: 45px;
  & label {
    display: block;
    margin-bottom: 10px;
    font-family: "NanumSquare";
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 0.2px;
  }
`;

const InputTextLine = styled(Input)`
  & {
    width: 100%;
    height: 40px;
    padding: 0;
    border: 0;
    border-bottom: 1px solid #a8a9aa;
    border-radius: 0;
    font-weight: 400;
    font-size: 18px;
  }
`;

const LoginRow = styled.div`
  position: absolute;
  right: 70px;
  bottom: 57px;
`;

interface IInputTextProps {
  label: string;
  placeholder: string;
  id: string;
  type?: string;
  value?: string;
  target?: RefObject<HTMLInputElement | HTMLButtonElement>;
  refTarget?: RefObject<HTMLInputElement>;
  setValue?: (value: IUseChangeParam) => void;
  next?: (value: string) => void;
}

function InputLabelText(props: IInputTextProps): JSX.Element {
  const values: IUseInput = useInput<HTMLInputElement | HTMLButtonElement>({
    id: props.id,
    type: props.type,
    placeholder: props.placeholder,
    initalValue: props.value,
    onChangeHandler: props.setValue,
    target: props.target,
    next: props.next,
  });
  return (
    <InputTextRow>
      <label>{props.label}</label>
      <InputTextLine
        ref={props.refTarget as RefObject<HTMLInputElement>}
        {...values}
      />
    </InputTextRow>
  );
}

// let company = "fastview";
// let id = "fastview";
// let password = "admin@0401";
let id = "";
let password = "";

function Login(): JSX.Element {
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
      label: "아이디",
      placeholder: "아이디를 입력하세요",
      target: passwordRef,
      value: id,
      setValue: setValue,
    },
    {
      id: "password",
      type: "password",
      label: "비밀번호",
      placeholder: "비밀번호를 입력하세요",
      refTarget: passwordRef,
      value: password,
      next: submitHandler,
      setValue: setValue,
    },
  ];
  return (
    <AuthContainer>
      <LoginFromWrapper>
        <LoginForm>
          <BgBox>
            <img
              src="/images/logo_sellermill_h.png"
              alt="뷰어스 세로형 로고이미지"
            />
          </BgBox>
          <FormBox>
            <LoginTitle as="h2" size="xl" align="center">
              VIEWUS 어드민 로그인 Sellermill 공급사 시스템 로그인
            </LoginTitle>
            {InputListData.map((item, idx) => (
              <InputLabelText key={idx} {...item} />
            ))}
            <LoginRow>
              <Button
                type="submit"
                text="로그인"
                color={ButtonColor.PRIMARY}
                btnSize={ButtonSize.MD}
                ref={submitRef}
                onClick={submitHandler}
              />
            </LoginRow>
          </FormBox>
        </LoginForm>
      </LoginFromWrapper>
    </AuthContainer>
  );
}
export default Login;
