import { Path, UseFormRegister, FieldError } from "react-hook-form";
export interface FormFieldType {
  inputType: string;
  name: string;
  label: string;
  required: boolean;
}
export interface FormProps {
  fields: Array<FormFieldType>;
  children?: JSX.Element;
}
export interface IFormValues {
  name: string;
  email?: string;
  password?: string;
  passwordRepeat?: string;
}
export interface InputProps {
  name: Path<IFormValues>;
  register: UseFormRegister<IFormValues>;
  errors?: FieldError | any;
  label: string;
  required: boolean;
  inputType?: string;
}
