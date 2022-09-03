import * as yup from "yup";
const ppFormValidation = yup.object().shape({
  name: yup
    .string()
    .matches(/^(?=.*[a-z\u3131-\uD79D])/gi, "사용할 수 없는 이름입니다."),
  domain: yup
    .string()
    .matches(/^(?=.*[a-z\u3131-\uD79D])/gi, "사용할 수 없는 이름입니다."),
});
export default ppFormValidation;
