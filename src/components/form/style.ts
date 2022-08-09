import styled from "styled-components";

export const FormMain = styled.form`
  width: 100%;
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

export const PageTitleWrapper = styled.div`
  width: 100%;
  margin-top: 0px;
  margin-bottom: 10px;
  padding: 40px 44px 20px 42px;
  border-bottom: 1px solid #e0e0e0;
  display: "flex";
  justify-content: "space-between";
`;
export const Ad = styled.span`
  font-family: Inter;
  font-size: 18px;
  font-weight: bold;
  font-stretch: normal;
  font-style: normal;
  line-height: normal;
  letter-spacing: normal;
  text-align: left;
`;
export const AdTitle = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const Buttons = styled.div`
  button:first-child {
    margin-right: 10px;
  }
`;
export const FieldWrapper = styled.div`
  display: flex;
  align-items: center;
`;
