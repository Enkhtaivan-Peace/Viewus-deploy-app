import { Path, UseFormRegister, FieldError } from "react-hook-form";
export interface FormFieldType {
  inputType: string;
  name: string;
  label: string;
  required?: boolean;
  selectOption?: Array<any>;
}
export interface FormProps {
  fields: Array<FormFieldType>;
  children?: JSX.Element;
  login?: boolean;
  register?: any;
  errors?: any;
  watch?: any;
  handleSubmit?: any;
  onSubmit?: any;
}
export interface IFormValues {
  name?: string;
  email?: string;
  password?: string;
  passwordRepeat?: string;
  contentTime?: string;
}

export interface InputProps {
  name: Path<IFormValues>;
  register: any;
  errors?: FieldError | any;
  label: string;
  required: boolean;
  inputType?: string;
  selectOption?: Array<any>;
  login?: boolean;
}
