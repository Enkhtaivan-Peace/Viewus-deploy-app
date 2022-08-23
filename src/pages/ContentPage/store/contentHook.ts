import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { State } from "store";
import { useApi } from "store/common";
import {
  rdxOpenLayout,
  rdxCloseLayout,
  rdxClickPp,
  apiFetchContent,
  apiGSlotContentList,
  apiSearchSlotContentList,
  rdxToggleSwitch,
  rdxDelete,
} from "./contentR";
import { IResSlotContentList } from "./contentVo";

export interface IUseContentReturn {
  isOpenLayout: boolean;
  clickedPpId: number;
  slotContentList?: IResSlotContentList[];
  openSlotLayout: () => Promise<void>;
  closeSlotLayout: () => Promise<void>;
  clickPpsa: (id: number) => Promise<void>;
  fetchSlotContent: (id: number) => Promise<number>;
  getSlotContentList: (slot_id?: string | number) => Promise<number>;
  toggleSwitch: (id: number) => Promise<void>;
  deletePP: (id1: number, id2: number) => Promise<void>;
  searchSlotContentList: (
    slot_id?: string | number,
    keyword?: string
  ) => Promise<number>;
}

const useContent = () => {
  const dispatch = useDispatch();
  const { apiResult } = useApi();
  const { isOpenLayout, clickedPpId, slotContentList } = useSelector(
    (state: State) => state.content
  );

  const getSlotContentList = async (
    slot_id: string | number
  ): Promise<number> => {
    const res = await apiResult(apiGSlotContentList, { slot_id });
    if (res) {
      return res.code;
    } else {
      return 999;
    }
  };

  const searchSlotContentList = async (
    slot_id: string | number,
    keyword?: string
  ): Promise<number> => {
    const res = await apiResult(apiSearchSlotContentList, { slot_id, keyword });
    if (res) {
      return res.code;
    } else {
      return 999;
    }
  };

  const openSlotLayout = async () => {
    dispatch(rdxOpenLayout({}));
  };
  const closeSlotLayout = async () => {
    dispatch(rdxCloseLayout({}));
  };
  const clickPpsa = async (id: number) => {
    dispatch(rdxClickPp({ value: id }));
  };

  const fetchSlotContent = async (id: number) => {
    const resCode = await apiResult(apiFetchContent, id);
    return resCode?.code as number;
  };
  const toggleSwitch = async (id: number) => {
    dispatch(rdxToggleSwitch({ value: id }));
  };
  const deletePP = async (id1: number, id2: number) => {
    dispatch(rdxDelete({ slot_id: id1, pp_id: id2 }));
  };
  return {
    clickPpsa,
    clickedPpId,
    isOpenLayout,
    openSlotLayout,
    closeSlotLayout,
    fetchSlotContent,
    getSlotContentList,
    searchSlotContentList,
    slotContentList,
    toggleSwitch,
    deletePP,
  } as IUseContentReturn;
};
export default useContent;
