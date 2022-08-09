import React from "react";
import styled from "styled-components";

const Wrapper = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  padding: 9px 15px 8px 7px;
  background-color: #363636;
`;

const HeaderItem = styled.div`
  font-size: 11px;
  font-weight: 300;
  color: #fff;
`;

const LogoutButton = styled.a``;
const Header = () => {
  return (
    <Wrapper>
      <HeaderItem>패스트뷰 콘텐츠 AD</HeaderItem>
      <HeaderItem>
        안녕하세요 [관리자 이름]님{" "}
        <LogoutButton style={{ marginLeft: 10 }} href="#">
          로그아웃
        </LogoutButton>
      </HeaderItem>
    </Wrapper>
  );
};

export default Header;
