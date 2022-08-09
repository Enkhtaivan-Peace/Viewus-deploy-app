import React from "react";
import { styled } from "styles/theme";
import MenuItem from "./menuItem";

const MainMenuWrapper = styled.nav`
  display: flex;
  flex-direction: column;
  width: 200px;
`;
const Menu = () => {
  const menuItems = [
    { text: "콘텐츠 관리", href: "/content" },
    { text: "PP사 관리", href: "/pp" },
    { text: "사용자 관리", href: "/customers" },
  ];
  return (
    <MainMenuWrapper>
      {menuItems.map((menu, idx) => (
        <MenuItem key={`menu-${idx}`} {...menu} />
      ))}
    </MainMenuWrapper>
  );
};

export default Menu;
