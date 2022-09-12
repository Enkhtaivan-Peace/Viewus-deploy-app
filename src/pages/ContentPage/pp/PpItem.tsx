import React, { FC, useCallback, useMemo } from "react";
import { CusText } from "components/ui/typography";
import { IconBtn, Item, Position } from "styles/components";
import styled from "styled-components";
import Button from "components/ui/Button";
import {
  ButtonType,
  ButtonIcon,
  ButtonSize,
  ListType,
} from "components/ComponentsType";
import useContent from "../store/contentHook";
import Switch from "components/ui/switch/switch";
interface IPpItem {
  listId: number;
  id: number;
  name: string;
  binded_pp_count: number;
  listType: string;
  isSelected?: boolean;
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
  border-bottom: 1px solid var(--default);
  &:hover {
    background: #f6f6f6;
  }
  &:last-child {
    border-bottom: none;
  }
`;
const BindedCountAndText = styled.div`
  width: 20px;
  display: flex;
  justify-content: flex-end;
`;
const PpItem: FC<IPpItem> = ({
  listId,
  id,
  name,
  binded_pp_count,
  isSelected,
  clickActiveId,
  listType,
  handleChecked,
}) => {
  const { clickPpsa, importContentSlot } = useContent();

  const handleClick = () => {
    switch (listType) {
      case ListType.NORMAL:
        clickPpsa(id);
        clickActiveId(id);
        break;
      case ListType.SINGLECLICKED:
        importContentSlot(id);
        clickActiveId(id);
    }
  };
  const classNames = useCallback(
    (isSelected: boolean, listType: string): string => {
      if (listType === ListType.SWITCHED) {
        return "";
      }
      return (isSelected && "active-menu") || "";
    },
    [isSelected, listType]
  );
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
        <BindedCountAndText>
          <CusText text={binded_pp_count === 0 ? "-" : binded_pp_count + ""} />
        </BindedCountAndText>
      </>
    );
  };
  return (
    <OneItem
      onClick={handleClick}
      className={classNames(isSelected!, listType)}
    >
      <Item padding="xs">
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

export default React.memo(PpItem);
