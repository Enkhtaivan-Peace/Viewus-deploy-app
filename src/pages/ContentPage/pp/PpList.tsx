import React, { FC } from "react";
import { Wrapper } from "styles/components";
import PpHeader from "./PpHeader";
import DisplayPpList from "./DisplayPpList";
import useContent from "../store/contentHook";

interface IPPlist {
  type: string;
  title?: string;
}

const PpList: FC<IPPlist> = ({ type, title }): JSX.Element => {
  const { idSwitchChange, clearPanel2 } = useContent();
  const handler = async () => {
    idSwitchChange();
    clearPanel2();
  };
  return (
    <Wrapper heightScreen overflow="auto" minus={86} column padding="5px">
      <PpHeader handlerFunction={handler} title={title} listType={type} />
      <DisplayPpList listType={type} />
    </Wrapper>
  );
};

export default React.memo(PpList);
