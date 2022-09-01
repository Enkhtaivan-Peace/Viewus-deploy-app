import React from "react";
import { Wrapper, WhiteLayer, PanelContainer } from "styles/components";
import { PanelState } from "../store/contentVo";
import OnairContentList from "../slotContent/onairContentList";
import { ContentType } from "../../../components/content/contentItem";
import useContent from "../store/contentHook";
import PpSlotBody from "../PpSlotBody";
import ErrorView from "../ErrorView";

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

export default Panel1;
