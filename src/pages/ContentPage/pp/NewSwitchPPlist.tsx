import usePPsa from "pages/PpSaPage/store/ppsaHook";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Switch from "components/ui/switch/switch";
import { State } from "store";
import { Item, Position, Wrapper } from "styles/components";
import styled from "styled-components";
import { CusText } from "components/ui/typography";
import PpHeader from "./PpHeader";
import useContent from "../store/contentHook";
interface IPP {
  id: number;
  name: string;
  domain: string;
  scrap_time: number;
}
interface IBindPP {
  pp_id?: number;
  pp_name?: string;
  bind_crud?: string;
  slot_count_pp?: number;
}
const ListNumber = styled.div`
  width: 15px;
  text-align: right;
`;

const NewSwitchPPlist = () => {
  const { fetchPPsa } = usePPsa();
  const { switchChange } = useContent();

  useEffect(() => {
    const fetchData = async (url: string) => {
      const res = await fetchPPsa(url);
    };
    fetchData(`page=0&length=30`);
  }, []);
  const handleChecked = (event: boolean, data: IPP) => {
    const { id, name } = data;
    const newData = {
      pp_id: id,
      pp_name: name,
      bind_crud: "insert",
    };
    console.log(newData);
    switchChange(event, newData);
  };
  const alreadySwitchedList = (el: IBindPP[], id: number) => {
    let newId;
    el.map(e => {
      if (e.pp_id === id) {
        newId = id;
      }
    });
    return newId;
  };
  const { pplist } = useSelector((state: State) => state.ppsaReducer);
  const { switchedList } = useSelector((state: State) => state.content);
  return (
    <Wrapper column>
      <PpHeader title="PP사 추가하기" listType={"switched"} />
      {pplist && pplist.length > 0 ? (
        (pplist || []).map((pp: IPP, idx: number) => {
          let checker = alreadySwitchedList(switchedList, pp.id);
          return (
            <Item key={`pp-${idx}`} padding="sm">
              <Position yAxis="space-between">
                <Position gap="40px">
                  <ListNumber>{pp.id}</ListNumber>
                  <CusText color="#363636" text={pp.name} />
                </Position>
                <Position gap="40px">
                  <Switch
                    value={checker === pp.id ? true : false}
                    change={(event: boolean) => handleChecked(event, pp)}
                    id={`change-${pp.id}`}
                  />
                </Position>
              </Position>
            </Item>
          );
        })
      ) : (
        <div></div>
      )}
    </Wrapper>
  );
};

export default NewSwitchPPlist;
