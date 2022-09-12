import React from "react";
import useContent from "../store/contentHook";
import { WhiteLayer, PanelContainer } from "styles/components";
import { PanelState } from "../store/contentVo";
import OnairContentList from "../slotContent/onairContentList";
import PpSlotBody from "../PpSlotBody";
import ErrorView from "../ErrorView";
import { ContentType } from "../../../components/content/contentItem";

const Panel1 = () => {
  const { panelState } = useContent();
  const renderPanel1 = (panelState: string) => {
    if (panelState === PanelState.editContents)
      return <OnairContentList type={ContentType.Edit} />;
    if (panelState) return <PpSlotBody />;
    return <ErrorView />;
  };
  return (
    <PanelContainer mr>
      <WhiteLayer>{renderPanel1(panelState!)}</WhiteLayer>
    </PanelContainer>
  );
};

export default React.memo(Panel1);
