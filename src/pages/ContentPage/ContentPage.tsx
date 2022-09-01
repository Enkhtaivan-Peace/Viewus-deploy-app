import React from "react";
import { Responsive, Wrapper } from "styles/components";
import PpList from "./pp/PpIndex";
import PpSlot from "./PpSlot";

const ContentPage = () => {
  return (
    <Wrapper heightScreen overflow="hidden">
      <Responsive>
        <PpList />
        <PpSlot />
      </Responsive>
    </Wrapper>
  );
};

export default React.memo(ContentPage);
