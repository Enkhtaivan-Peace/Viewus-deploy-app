import React from "react";
import { PanelContainer, WhiteLayer } from "styles/components";
import PpList from "../pp/PpList";
import OnairContentList from "../slotContent/onairContentList";
import ContentList from "../slotContent/contentList";
import { ContentType } from "../../../components/content/contentItem";
import { PanelState } from "../store/contentVo";
import useContent from "../store/contentHook";
import SwitchPPlist from "../pp/SwitchPPlist";
import ErrorView from "../ErrorView";
import { ListType } from "components/ComponentsType";
// import DisplayPpList from "../pp/DisplayPpList";

function Panel2(): JSX.Element {
  const { panelState } = useContent();
  const renderPanel2 = () => {
    if (panelState === PanelState.addPP) return <SwitchPPlist />;
    // if (panelState === PanelState.addPP)
    //   return <DisplayPpList listType="switched" />;
    if (panelState === PanelState.importPP)
      return <PpList title="슬롯정보 가져오기" type={ListType.SINGLECLICKED} />;
    if (panelState === PanelState.contents)
      return <OnairContentList type={ContentType.View} />;
    if (panelState === PanelState.editContents) return <ContentList />;
    return <ErrorView />;
  };
  return (
    <PanelContainer>
      <WhiteLayer>{renderPanel2()}</WhiteLayer>
    </PanelContainer>
  );
}

export default React.memo(Panel2);
