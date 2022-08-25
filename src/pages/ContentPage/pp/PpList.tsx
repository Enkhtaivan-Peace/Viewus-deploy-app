import React, { FC } from "react";
import { IResPPsa } from "pages/PpSaPage/store/ppsaVo";
import { Wrapper } from "styles/components";
import PpHeader from "./PpHeader";
import DisplayPpList from "./DisplayPpList";
export enum ListType {
  NORMAL = "normal",
  SWITCHED = "switched",
  SINGLECLICKED = "singleClicked",
}
interface IPPlist {
  type: string;
  title?: string;
}

const PpList: FC<IPPlist> = ({ type, title }): JSX.Element => {
  return (
    <Wrapper heightFull column padding="5px">
      <PpHeader title={title} listType={type} />
      <DisplayPpList listType={type} />
    </Wrapper>
  );
};

export default PpList;
