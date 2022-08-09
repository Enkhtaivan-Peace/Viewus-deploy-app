import React from "react";
import {
  ContainerBox,
  ListIndexBox,
  ListImage,
  ListContent,
  ListText,
  DivBox,
  PcIcon,
  NextText,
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
              <ListText>{elment.content}</ListText>
              <DivBox>
                <PcIcon></PcIcon>
                <NextText>{elment.smallText}</NextText>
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
