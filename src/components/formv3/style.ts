import styled from "styled-components";

export const FormMain = styled.form`
  width: 100%;
  padding: 10px;
`;
export const FormField = styled.div`
  width: 100%;
  margin: 0 0 10px;
  display: flex;
  padding: 35px 10px 30px;
  border-radius: 3px;
  background-color: #f5f5f5;
`;
export const FieldLabel = styled.span`
  display: flex;
  justify-content: flex-end;
  height: 100%;
  align-items: center;
  padding-right: 19px;
`;

export const PassRepeatText = styled.span`
  margin-right: 19px;
`;

export const Buttons = styled.div`
  button:first-child {
    margin-right: 10px;
    color: black;
  }
`;
export const FieldWrapper = styled.div`
  display: flex;
  align-items: center;
`;
