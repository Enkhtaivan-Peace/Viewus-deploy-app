import React, { FC } from "react";
import { Row, Col } from "react-grid-system";
import { PassRepeatText } from "../style";
// import Input from "../input/Input";

interface PasswordFieldProps {
  inputType: string;
  reg: any;
  error: any;
}
const PasswordField: FC<PasswordFieldProps> = ({
  inputType,
  reg,
  error,
}): JSX.Element => {
  return (
    <Row>
      <Col md={4}>{/* <Input {...reg} {...error} type={inputType} /> */}</Col>
      <Col md={8}>
        <PassRepeatText style={{ marginRight: "19px" }}>
          비밀번호 확인
        </PassRepeatText>
        {/* <Input {...reg} {...error} type={inputType} /> */}
      </Col>
    </Row>
  );
};

export default PasswordField;
