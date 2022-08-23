import React, { FC } from "react";
import Menu from "components/menu/Menu";
import { Item, Wrapper, WhiteLayer } from "styles/components";
import SidebarHeader from "./SidebarHeader";
import styled from "styled-components";
const SideContainer = styled.div`
  width: 200px;
  min-height: 100vh;
  margin: 10px 0 0 0;
`;
const Sidebar: FC = (): JSX.Element => {
  return (
    <SideContainer>
      <WhiteLayer>
        <Wrapper column>
          <SidebarHeader />
          <Menu />
        </Wrapper>
      </WhiteLayer>
    </SideContainer>
  );
};

export default React.memo(Sidebar);
