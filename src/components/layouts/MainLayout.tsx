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
  height: inherit;
  margin: 10px 0 0 0;
  padding: 0px 10px;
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
