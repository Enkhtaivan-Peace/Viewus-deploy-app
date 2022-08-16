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
    edit,
    name,
    required,
    register,
    setValue,
    errors,
    watch,
    selectOption,
    descText,
    defaultValue,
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
          edit={edit}
          defaultValue={defaultValue}
        />
        {name !== "password" && (
          <Text mgLeft={27} size="md" color="#676767">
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
            setValue={setValue}
            errors={errors}
            // defaultValue={defaultValue}
          />
          {name === "password" && (
            <Text mgLeft={31} mgRight={151} size="md" color="#676767">
              {descText}
            </Text>
          )}
        </FieldWrapper>
      )}
    </FormField>
  );
};

export default React.memo(FormRow);
