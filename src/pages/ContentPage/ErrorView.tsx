import React, { FC } from "react";
import styled from "styled-components";
import { CusText } from "components/ui/typography";
interface IErrorView {
  mt?: number;
  first?: boolean;
  last?: boolean;
  text?: string;
}
const ErrorContainer = styled.div<{ mt?: number; first?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  height: ${props => (props.first ? "calc(100vh - 81px)" : "100vh")};
  margin-top: ${props => (props.first ? "-45px" : "0")};
`;
const ErrorView: FC<IErrorView> = ({ mt, first, text }): JSX.Element => {
  return (
    <ErrorContainer mt={mt} first={first}>
      <CusText text={text ? text : "선택한 정보가 없습니다."} color="#BDBDBD" />
    </ErrorContainer>
  );
};

export default React.memo(ErrorView);
