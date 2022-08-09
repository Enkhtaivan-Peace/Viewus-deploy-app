import React, { FC } from "react";
import { Path } from "react-hook-form";
import { Field } from "./parts";
import { IFormValues } from "./type";
import { FormField, FieldWrapper } from "./style";
import { Text } from "styles/components";
const FormRow: FC<any> = ({
  inputType,
  label,
  name,
  required,
  register,
  errors,
  watch,
  descText,
}) => {
  return (
    <FormField>
      <FieldWrapper>
        <Field
          inputType={inputType}
          label={label}
          name={name as Path<IFormValues>}
          required={required}
          register={register}
          errors={errors}
        />
        {name !== "password" && (
          <Text style={{ marginLeft: 31 }} size="md" color="#676767">
            {descText}
          </Text>
        )}
      </FieldWrapper>
      {name === "password" && (
        <FieldWrapper>
          <Field
            inputType={inputType}
            label={"비밀번호 확인"}
            name={"passwordRepeat"}
            required={required}
            register={register}
            errors={errors}
          />
          {name === "password" && (
            <Text
              size="md"
              color="#676767"
              style={{ marginLeft: 31, marginRight: 151 }}
            >
              {descText}
            </Text>
          )}
        </FieldWrapper>
      )}
    </FormField>
  );
};

export default FormRow;
