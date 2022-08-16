import React, { FC } from "react";
import Menu from "components/menu/Menu";
import { Item, Position, Wrapper } from "styles/components";
import SidebarHeader from "./SidebarHeader";
import styled from "styled-components";
const SibebarHeaderWrapper = styled.div`
  width: 100%;
  padding: 28px 0;
  border-bottom: 1px solid #e0e0e0;
`;
const Sidebar: FC = (): JSX.Element => {
  return (
    <Item width="200px" bg="#fff">
      <Wrapper column>
        <SibebarHeaderWrapper>
          <SidebarHeader />
        </SibebarHeaderWrapper>
        <Item>
          <Menu />
        </Item>
      </Wrapper>
    </Item>
  );
};

export default Sidebar;
