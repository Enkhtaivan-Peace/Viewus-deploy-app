import React, { FC } from "react";
import styled from "styled-components";
import { Header, Sidebar } from "./index";
interface MainLayoutProps {
  children: JSX.Element;
}

const MainLayoutWrapper = styled.div`
  width: 100%;
  margin: 0 auto;
  background-color: #f6f6f6;
`;

const MainWrapper = styled.main`
  display: flex;
`;

const PageWrapper = styled.div`
  width: 100%;
  margin-top: 5px;
  padding: 0px 7px;
  background-color: #fff;
`;

const MainLayout: FC<MainLayoutProps> = ({ children }) => {
  return (
    <MainLayoutWrapper>
      <Header />
      <MainWrapper>
        <Sidebar />
        <PageWrapper>{children}</PageWrapper>
      </MainWrapper>
    </MainLayoutWrapper>
  );
};

export default MainLayout;
