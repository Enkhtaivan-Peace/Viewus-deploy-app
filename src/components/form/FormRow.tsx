import React, { FC } from "react";
import { Path } from "react-hook-form";
import { Field } from "./parts";
import { IFormValues } from "./type";
import { FormField, FieldWrapper } from "./style";
import { Text } from "styles/components";
const FormRow: FC<any> = props => {
  const {
    inputType,
    label,
    name,
    required,
    register,
    errors,
    watch,
    selectOption,
    descText,
  } = props;
  return (
    <FormField>
      <FieldWrapper>
        <Field
          inputType={inputType}
          label={label}
          name={name as Path<IFormValues>}
          selectOption={selectOption}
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
            label={"이메일 주소"}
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
