import React from "react";
import { Responsive, Wrapper } from "styles/components";
import Panel1 from "./Panel1/Panel1";
import Panel2 from "./Panel2/Panel2";
import PpList from "./pp/PpIndex";
import PpSlot from "./PpSlot";

const ContentPage = () => {
  return (
    <Wrapper>
      <Responsive>
        <PpList />
        <PpSlot>
          <Panel1 />
          <Panel2 />
        </PpSlot>
      </Responsive>
    </Wrapper>
  );
};

export default React.memo(ContentPage);
