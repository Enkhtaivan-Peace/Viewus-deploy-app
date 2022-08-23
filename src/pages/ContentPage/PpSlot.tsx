import React, { FC } from "react";
import { Responsive, Wrapper } from "styles/components";
import SlotHeader from "./SlotHeader";
interface IPplot {
  children: React.ReactNode[];
}

const PpSlot: FC<IPplot> = ({ children }) => {
  return (
    <Wrapper column>
      <SlotHeader />
      <Wrapper>
        <Responsive>
          <Wrapper width="60%">{children[0]}</Wrapper>
          <Wrapper width="40%">{children[1]}</Wrapper>
        </Responsive>
      </Wrapper>
    </Wrapper>
  );
};

export default PpSlot;
