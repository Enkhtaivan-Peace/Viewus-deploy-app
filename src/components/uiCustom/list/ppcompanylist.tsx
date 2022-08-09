import React from "react";
import {
  DivBoxes,
  ItemIndexBox,
  PpName,
  PcIcons,
  PpContentWatch,
} from "styles/frontStyles";

const PPCompanyList = (props: any) => {
  return (
    <div>
      {props.data ? (
        (props.data || []).map((elment: any, idx: any) => (
          <DivBoxes
            style={props.clicked ? { backgroundColor: "#eee" } : {}}
            onClick={props.onClick}
            key={elment.id}
          >
            <ItemIndexBox>{idx + 1}</ItemIndexBox>
            <PpName>
              {elment.companyName}
              <PcIcons />
            </PpName>
            <PpContentWatch>{elment.watched}</PpContentWatch>
          </DivBoxes>
        ))
      ) : (
        <div></div>
      )}
    </div>
  );
};

export default PPCompanyList;
