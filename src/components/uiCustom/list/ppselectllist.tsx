import React from "react";
import {
  ListBox,
  ListIndex,
  ListTextAndSwitch,
  Divider,
} from "styles/frontStyles";
import Switch from "../switch/switch";

const PpSelectList = (props: any) => {
  return (
    <div>
      {props.data ? (
        (props.data || []).map((elment: any, idx: any) => (
          <div key={elment.id}>
            <ListBox>
              <ListIndex>{idx + 1}</ListIndex>
              <ListTextAndSwitch>
                <p>{elment.name}</p>
                <Switch id={elment.id} />
              </ListTextAndSwitch>
            </ListBox>
            <Divider></Divider>
          </div>
        ))
      ) : (
        <div></div>
      )}
    </div>
  );
};

export default PpSelectList;
