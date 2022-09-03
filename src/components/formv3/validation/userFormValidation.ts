import * as yup from "yup";
const userFormValidation = yup.object().shape({
  user_name: yup
    .string()
    .required("사용할 수 없는 이름입니다.")
    .matches(/^[a-zA-Z\u3131-\uD79D ]*$/, "사용할 수 없는 이름입니다."),
  email: yup
    .string()
    .matches(
      /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/i,
      "사용할 수 없는 이메일 주소 입니다."
    ),
  password: yup
    .string()
    .required("사용할 수 없는 비밀번호 입니다.")
    // .min(8, "비밀번호 공백없이 8글자의 기호 입력")
    // .max(15, "비밀번호 공백없이 15글자의 기호 입력")
    .min(8, "사용할 수 없는 비밀번호 입니다.")
    .max(15, "사용할 수 없는 비밀번호 입니다.")
    .matches(
      /^(?=.*[0-9a-z\u3131-\uD79D])/gi,
      "사용할 수 없는 비밀번호 입니다."
    ),
  passwordRepeat: yup
    .string()
    .required("비밀번호가 일치 하지 않습니다.")
    .oneOf([yup.ref("password")], "비밀번호가 일치 하지 않습니다."),
});
export default userFormValidation;
