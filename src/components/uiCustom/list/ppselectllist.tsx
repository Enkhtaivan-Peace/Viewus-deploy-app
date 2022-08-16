import React from "react";
import { Item, Text } from "styles/components";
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
          <Item key={elment.id}>
            <ListBox>
              <ListIndex>{idx + 1}</ListIndex>
              <ListTextAndSwitch>
                <Text size="md">{elment.name}</Text>
                <Switch id={elment.id} />
              </ListTextAndSwitch>
            </ListBox>
            <Divider></Divider>
          </Item>
        ))
      ) : (
        <div></div>
      )}
    </div>
  );
};

export default PpSelectList;
