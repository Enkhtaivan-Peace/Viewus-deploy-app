import React, { useMemo } from "react";
import Switch from "components/ui/switch/switch";
import { Item, Position } from "styles/components";
import { CusText } from "components/ui/typography";
import useContent from "../store/contentHook";
import { IResPPsa } from "../../PpSaPage/store/ppsaVo";
import { FontFamilyKIND } from "components/ComponentsType";
import styled from "styled-components";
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
interface SwitchPPItemProps {
  pp: IResPPsa;
  activeId: number;
  clickActiveId: (id: number) => void;
}

const SwitchPPItem = ({
  pp,
  activeId,
  clickActiveId,
}: SwitchPPItemProps): JSX.Element => {
  const { switchChange, switchedList, slot_id } = useContent();
  const checked = useMemo(() => {
    let checked = false;
    for (let i = 0; switchedList && i < switchedList.length; i++) {
      const e = switchedList[i];
      if (e.pp_id === pp.id) {
        checked = true;
        break;
      }
    }
    return checked;
  }, [pp, slot_id]);

  const handleChecked = (event: boolean, data: IResPPsa) => {
    const { id, name } = data;
    let bind_id: number | undefined;
    switchedList.map(el => {
      if (el.pp_id === id) {
        bind_id = el.bind_id;
      }
      return bind_id;
    });
    const newData = {
      bind_id: bind_id,
      pp_id: id,
      pp_name: name,
      slot_pp_count: 1,
      bind_crud: "insert",
    };
    switchChange(event, newData);
  };
  const classNames = (activeId: number): string => {
    return (activeId === pp.id && "active-menu") || "";
  };
  const handleClick = () => {
    clickActiveId(pp.id);
  };
  return (
    <OneItem onClick={handleClick} className={classNames(activeId)}>
      <Item padding="xs">
        <Position yAxis="space-between">
          <Position gap="40px">
            <CusText text={pp.id + ""} font={FontFamilyKIND.LIGHT} />
            <CusText
              color="#363636"
              text={pp.name}
              font={FontFamilyKIND.LIGHT}
            />
          </Position>
          <Position gap="40px">
            <Switch
              value={checked}
              change={(event: boolean) => handleChecked(event, pp)}
              id={`change-${pp.id}`}
            />
          </Position>
        </Position>
      </Item>
    </OneItem>
  );
};

export default React.memo(SwitchPPItem);
