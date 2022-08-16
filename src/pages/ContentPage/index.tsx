import React from "react";
import { Item, Wrapper } from "styles/components";
import PpContentControl from "./PpContentControl";
import PpSelect from "./PpSelect";
import PpSlotContents from "./PpSlotContents";
import PpSlotControl from "./PpSlotControl";

const ContentPage = () => {
  return (
    <Wrapper grid gap="10px">
      <Item>
        <PpContentControl />
      </Item>
      <Item width={"695px"}>
        <PpSlotControl />
      </Item>
      <Item>
        <PpSelect />
        <PpSlotContents />
      </Item>
    </Wrapper>
  );
};

export default ContentPage;
