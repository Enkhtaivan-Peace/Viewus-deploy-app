import React, { FC } from "react";
import styled from "styled-components";
import { Wrapper } from "styles/components";
import { Header, Sidebar } from "./index";
interface MainLayoutProps {
  children: JSX.Element;
}

const PageWrapper = styled.div`
  width: 100%;
  height: 100vh;
  min-height: 100%;
  margin: 10px;
  padding: 0px 10px;
  background-color: #fff;
`;

const MainLayout: FC<MainLayoutProps> = ({ children }) => {
  return (
    <Wrapper column bg="#f6f6f6">
      <Header />
      <Wrapper>
        <Sidebar />
        <PageWrapper>{children}</PageWrapper>
      </Wrapper>
    </Wrapper>
  );
};

export default MainLayout;
