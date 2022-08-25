import React, { FC } from "react";
import { Position } from "styles/components";
import styled from "styled-components";
interface IErrorView {
  mt?: number;
}
const ErrorContainer = styled.div<{ mt?: number }>`
  height: 100%;
  margin-top: ${props => (props.mt ? props.mt : "0")}px;
`;
const ErrorView: FC<IErrorView> = ({ mt }): JSX.Element => {
  return (
    <ErrorContainer mt={mt}>
      <Position heightFull>선택한 정보가 없습니다.</Position>
    </ErrorContainer>
  );
};

export default ErrorView;
