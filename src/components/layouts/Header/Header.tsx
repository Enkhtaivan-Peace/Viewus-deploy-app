import { CusText } from "components/ui/typography";
import React from "react";
import styled from "styled-components";
import { Position, Wrapper } from "styles/components";

const LogoutButton = styled.button`
  margin-left: 10px;
  outline: none;
  background: none;
  border: none;
`;
const Header = () => {
  return (
    <Wrapper bg="#363636" padding="10px">
      <Position width="100%" yAxis="space-between">
        <CusText text="패스트뷰 콘텐츠 AD" color="#fff" font="light" />
        <Position>
          <CusText
            text=" 안녕하세요 [관리자 이름]님"
            color="#fff"
            font="light"
          />
          <LogoutButton>
            <CusText text="로그아웃" color="#fff" font="light" />
          </LogoutButton>
        </Position>
      </Position>
    </Wrapper>
  );
};

export default Header;
