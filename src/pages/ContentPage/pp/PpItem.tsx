import React, { FC, useEffect, useState } from "react";
import { CusText } from "components/ui/typography";
import { IconBtn, Item, Position, Wrapper } from "styles/components";
import styled from "styled-components";
import Button from "components/ui/Button";
import {
  ButtonType,
  ButtonIcon,
  ButtonColor,
  ButtonSize,
} from "components/ComponentsType";
import useContent from "../store/contentHook";
import { ListType } from "./PpList";
import Switch from "components/ui/switch/switch";
interface IPpItem {
  listId: number;
  id: number;
  name: string;
  binded_pp_count: number;
  activeId: number;
  listType: string;
  clickActiveId: (id: number) => void;
  handleChecked?: any;
}
const ListNumber = styled.div`
  width: 15px;
  text-align: right;
`;
const OneItem = styled.div`
  cursor: pointer;
  font-family: var(--font-family-light);
  &:hover {
    background: #f6f6f6;
  }
`;
const PpItem: FC<IPpItem> = ({
  listId,
  id,
  name,
  binded_pp_count,
  clickActiveId,
  activeId,
  listType,
  handleChecked,
}) => {
  const { clickPpsa, openSlotLayout, closeSlotLayout, clickedPpId } =
    useContent();
  const handleClick = async (id: number, listType: string) => {
    if (listType === ListType.SWITCHED) {
      return;
    }
    clickActiveId(id);
    await clickPpsa(id);
    await openSlotLayout();
  };
  const classNames = (activeId: number, listType: string): string => {
    if (listType === ListType.SWITCHED) {
      return "";
    }
    return (activeId === id && "active-menu") || "";
  };
  const renderExtraItem = (listType: string): JSX.Element => {
    if (listType === ListType.SWITCHED) {
      const checkedItem = { id, name };
      return (
        <Switch
          id={`item-${id}`}
          name={name}
          change={() => handleChecked(checkedItem)}
        />
      );
    }
    return (
      <>
        <IconBtn>
          <Button
            kinds={ButtonType.BORDER}
            iconPosition="center"
            iconName={ButtonIcon.TV}
            btnSize={ButtonSize.XS}
          />
        </IconBtn>
        <CusText text={binded_pp_count + ""} />
      </>
    );
  };
  return (
    <OneItem
      onClick={() => handleClick(id, listType)}
      className={classNames(activeId, listType)}
    >
      <Item padding="sm">
        <Position yAxis="space-between">
          <Position gap="40px">
            <ListNumber>{listId}</ListNumber>
            <CusText text={name} />
          </Position>
          <Position gap="40px">{renderExtraItem(listType)}</Position>
        </Position>
      </Item>
    </OneItem>
  );
};

export default PpItem;
