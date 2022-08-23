import React from "react";
import styled from "styled-components";
import { WhiteLayer } from "styles/components";
import PpList, { ListType } from "../pp/PpList";
import usePPsa from "pages/PpSaPage/store/ppsaHook";

const PanelContainer = styled.div`
  width: 100%;
  height: 100vh;
  margin-left: 10px;
`;
const Panel2 = (): JSX.Element => {
  return (
    <PanelContainer>
      <WhiteLayer padding="5px">
        <PpList title="Ppsa Add" type={ListType.SWITCHED} />
      </WhiteLayer>
    </PanelContainer>
  );
};

export default Panel2;
