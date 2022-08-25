import React, { FC } from "react";
import styled from "styled-components";
import { Wrapper } from "styles/components";
import { Header, Sidebar } from "./index";
interface MainLayoutProps {
  children: JSX.Element;
}

const AppWrapper = styled.div`
  background-color: var(--default);
`;
const PageWrapper = styled.div`
  width: 100%;
  /* overflow-y: scroll; */
  height: inherit;
  margin: 5px 0 0 0;
  padding-left: 5px;
`;

const MainLayout: FC<MainLayoutProps> = ({ children }) => {
  return (
    <AppWrapper>
      <Wrapper column>
        <Header />
        <Wrapper>
          <Sidebar />
          <PageWrapper>{children}</PageWrapper>
        </Wrapper>
      </Wrapper>
    </AppWrapper>
  );
};

export default MainLayout;
