import React, { FC, useState } from "react";
import Menu from "components/menu";
import {
  Wrapper,
  SidebarSubWrapper,
  Title,
  AdminName,
} from "styles/frontStyles";

const Sidebar: FC = () => {
  return (
    <Wrapper>
      <SidebarSubWrapper>
        <Title>콘텐츠 AD 관리</Title>
        <AdminName>[관리자 이름] 관리자</AdminName>
      </SidebarSubWrapper>
      <SidebarSubWrapper>
        <Menu />
      </SidebarSubWrapper>
    </Wrapper>
  );
};

export default Sidebar;
