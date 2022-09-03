import React, { useEffect } from "react";
import { UseFormReturn } from "react-hook-form";
const useFormHook = (
  methods: UseFormReturn<any>,
  edit?: boolean,
  defaultValue?: any
) => {
  const {
    reset,
    watch,
    getValues,
    handleSubmit,
    formState: { errors },
  } = methods;

  const [usernameLength, setUserNameLength] = React.useState<number>(0);
  watch("user_name");
  const userNameInputVal = getValues("user_name");
  console.log(`values: `, userNameInputVal?.split("")?.length);

  useEffect(() => {
    const userNameLength: number = userNameInputVal?.split("")?.length;
    setUserNameLength(userNameLength);
  }, [errors]);

  useEffect(() => {
    edit && defaultValue && reset(defaultValue);
  }, [defaultValue]);
  return {};
};

export default useFormHook;
