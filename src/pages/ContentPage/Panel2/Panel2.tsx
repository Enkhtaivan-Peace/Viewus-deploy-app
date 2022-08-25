import React from "react";
import styled from "styled-components";
import { WhiteLayer } from "styles/components";
import PpList, { ListType } from "../pp/PpList";
import OnairContentList from "../slotContent/onairContentList";
import ContentList from "../slotContent/contentList";
import { ContentType } from "../../../components/content/contentItem";
import { PanelState } from "../store/contentVo";
import useContent from "../store/contentHook";
import NewSwitchPPlist from "../pp/NewSwitchPPlist";
import ErrorView from "../ErrorView";

const PanelContainer = styled.div`
  width: 100%;
  height: 100vh;
  margin-left: 5px;
`;

function Panel2(): JSX.Element {
  const { panelState } = useContent();
  const renderPanel2 = () => {
    if (panelState === PanelState.addPP) return <NewSwitchPPlist />;
    if (panelState === PanelState.importPP)
      return <PpList title="Ppsa Add" type={ListType.SINGLECLICKED} />;
    if (panelState === PanelState.contents)
      return <OnairContentList type={ContentType.View} />;
    if (panelState === PanelState.editContents) return <ContentList />;
    return <ErrorView />;
  };
  return (
    <PanelContainer>
      <WhiteLayer padding="5px">{renderPanel2()}</WhiteLayer>
    </PanelContainer>
  );
}

export default Panel2;
