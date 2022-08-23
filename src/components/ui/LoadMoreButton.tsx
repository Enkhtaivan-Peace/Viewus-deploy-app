import React, { FC, useState, useEffect } from "react";
import styled from "styled-components";
import { Text } from "styles/components";
import { usePageContext } from "../../pages/pageCtx/PageContext";
interface ILoadMore {
  text: string;
  ppsa?: boolean;
}
const OutlineBtn = styled.button`
  outline: none;
  border: none;
  background: none;
  padding: 0;
  margin: 0;
`;
const LoadMoreButton: FC<ILoadMore> = ({ text, ppsa }): JSX.Element => {
  const { page, length, setPage, setLength } = usePageContext();
  console.log(`page=${page} - length=${length}`);
  return (
    <OutlineBtn
      onClick={() => {
        ppsa ? setLength!(10) : setLength!(2);
      }}
    >
      <Text
        align="center"
        size="xl"
        weight="medium"
        color="#b4b4b4"
        mgTop={20}
        mgBottom={17}
      >
        {text}
      </Text>
    </OutlineBtn>
  );
};
export default LoadMoreButton;
