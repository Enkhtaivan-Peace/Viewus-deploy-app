import React, { FC } from "react";
import { NavLink } from "react-router-dom";
import { styled } from "styles/theme";

interface MenuItemProps {
  text: string;
  href: string;
}

const OneMenu = styled.button`
  width: 100%;
  text-align: left;
  font-size: 13px;
  padding: 11px 66px 12px 65px;
  outline: none;
  border: none;
  background: transparent;
`;

const MenuItem: FC<MenuItemProps> = props => {
  const { text, href } = props;
  return (
    <NavLink
      to={href}
      className={({ isActive }) => (isActive ? "active-menu" : "")}
    >
      <OneMenu>{text}</OneMenu>
    </NavLink>
  );
};

export default MenuItem;
