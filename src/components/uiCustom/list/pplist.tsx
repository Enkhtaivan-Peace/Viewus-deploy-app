import React from "react";
import { Item, Text } from "styles/components";
import {
  ContainerBox,
  ListIndexBox,
  ListImage,
  ListContent,
  DivBox,
  PcIcon,
} from "styles/frontStyles";

const ListPP = (props: any) => {
  return (
    <div>
      {props.data ? (
        (props.data || []).map((elment: any, idx: any) => (
          <ContainerBox key={elment.id}>
            <ListIndexBox>{idx + 1}</ListIndexBox>
            <ListImage>{elment.image}</ListImage>
            <ListContent>
              <Text size="sm">{elment.content}</Text>
              <DivBox>
                <PcIcon></PcIcon>
                <Text size="sm">{elment.smallText}</Text>
              </DivBox>
            </ListContent>
          </ContainerBox>
        ))
      ) : (
        <div></div>
      )}
    </div>
  );
};

export default ListPP;
