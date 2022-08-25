import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { State } from "store";
import { useApi } from "store/common";
import {
  rdxClickPp,
  apiFetchContent,
  apiGSlotContentList,
  apiSearchSlotContentList,
  rdxToggleSwitch,
  rdxDelete,
  rdxRefreshTimeChange,
  rdxCountChange,
  rdxSlotPpCountChange,
  rdxAddPP2Slot,
  rdxEditSlotContents,
  rdxShowSlotContents,
  rdxClearPanel2,
  rdxImportPP2Slot,
  rdxShowImportPP,
  rdxShowAddPP,
  rdxShareContent,
  rdxClearContentEditState,
  IContentState,
  apiSaveSlotContent,
  apiSlotCopy,
  rdxSwitchedList,
  rdxSortSlotContent,
  rdxDeleteContent,
  rdxChangeContentSort,
  apiPostSlotContentList,
  rdxSwitchedListToPPlist,
} from "./contentR";
import {
  IResSlotContentList,
  ISlotContentSearch,
  IFetchContentSlot,
  ISwitchBindPP,
  IBindedPPs,
  ISortedSlotContentList,
  SortDirection,
  IReqPostSlotContent,
} from "./contentVo";

export interface IUseContentReturn extends IContentState {
  clickPpsa: (id: number) => Promise<void>;
  fetchSlotContent: (id: number) => Promise<number>;
  getSlotContentList: (slot_id?: string | number) => Promise<number>;
  toggleSwitch: (id: number) => Promise<void>;
  deletePP: (id1: number, id2: number) => Promise<void>;
  searchContentList: (
    slot_id?: string | number,
    keyword?: string,
    pp_id?: string
  ) => Promise<IResSlotContentList[]>;
  saveSlotContent: (data: IFetchContentSlot) => Promise<void>;
  sortSlotContent: (data: ISortedSlotContentList[]) => Promise<void>;
  saveSlotContentList: (data: IReqPostSlotContent) => Promise<number>;
  refreshTimeChange: (id: number, time: number) => Promise<void>;
  countChange: (id: number, count: number) => Promise<void>;
  switchChange: (event: boolean, data: ISwitchBindPP) => Promise<void>;
  slotPpCountChange: (
    id: number,
    pp_id: number,
    count: number
  ) => Promise<void>;
  addPPToSlot: (pplist: string | number[]) => Promise<void>;
  importPPToSlot: (pp: string | number) => Promise<void>;
  editSlotContents: () => Promise<void>;
  clearPanel2: () => Promise<void>;
  clearContentEditState: () => Promise<void>;
  showPPSwitchToP2: (data: IBindedPPs[], id: number) => Promise<void>;
  showPPToP2: () => Promise<void>;
  showSlotContents: (slot: IFetchContentSlot) => Promise<void>;
  shareContent: (id: number) => Promise<void>;
  copyContentSlot: (data: string) => Promise<void>;
  deleteContent: (id: number) => Promise<void>;
  changeContentSort: (id: number, direction: SortDirection) => Promise<void>;
  switchedListToPPList: () => Promise<void>;
}

const useContent = () => {
  const dispatch = useDispatch();
  const { apiResult } = useApi();
  const {
    clickedPpId,
    slotContentList,
    panelState,
    selectedSlot,
    importedPP,
    addedPPList,
    allContentList,
  } = useSelector((state: State) => state.content);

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

  const searchContentList = async (
    slot_id: string | number,
    keyword?: string,
    pp_id?: string
  ): Promise<IResSlotContentList[]> => {
    const param: ISlotContentSearch = { slot_id };
    if (keyword) param.keyword = keyword;
    if (pp_id) param.pp_id = pp_id;
    const res = await apiResult(apiSearchSlotContentList, param);
    if (res && res.content) {
      return res.content;
    } else {
      return [];
    }
  };
  const importPPToSlot = (pp: string | number) => {
    dispatch(rdxImportPP2Slot(pp));
  };

  const addPPToSlot = (ppList: string | number[]) => {
    dispatch(rdxAddPP2Slot(ppList));
  };

  const showPPSwitchToP2 = (value: IBindedPPs[], id: number) => {
    dispatch(rdxShowAddPP({ value: value, id: id }));
  };
  const copyContentSlot = async (data: string) => {
    const resCode = await apiResult(apiSlotCopy, data);
  };

  const deleteContent = (id: number) => {
    dispatch(rdxDeleteContent({ id }));
  };

  const changeContentSort = (id: number, direction: SortDirection) => {
    dispatch(rdxChangeContentSort({ id, direction }));
  };

  const showPPToP2 = () => {
    dispatch(rdxShowImportPP());
  };

  const editSlotContents = () => {
    dispatch(rdxEditSlotContents());
  };

  const clearPanel2 = () => {
    dispatch(rdxClearPanel2());
  };

  const clearContentEditState = () => {
    dispatch(rdxClearContentEditState());
  };

  const showSlotContents = (slot: IFetchContentSlot) => {
    dispatch(rdxShowSlotContents(slot));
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
  const saveSlotContent = async (data: IFetchContentSlot) => {
    const resCode = await apiResult(apiSaveSlotContent, data);
  };
  const saveSlotContentList = async (
    data: IReqPostSlotContent
  ): Promise<number> => {
    const res = await apiResult(apiPostSlotContentList, data);
    if (res) {
      return res.code;
    } else {
      return 999;
    }
  };
  const refreshTimeChange = async (id: number, time: number) => {
    dispatch(rdxRefreshTimeChange({ slot_id: id, newRefreshTime: time }));
  };
  const countChange = async (id: number, count: number) => {
    dispatch(rdxCountChange({ slot_id: id, newSlotCount: count }));
  };
  const shareContent = async (id: number) => {
    dispatch(rdxShareContent({ id }));
  };

  const slotPpCountChange = async (
    id: number,
    pp_id: number,
    count: number
  ) => {
    dispatch(
      rdxSlotPpCountChange({
        slot_id: id,
        slot_pp_id: pp_id,
        newSlotPpCount: count,
      })
    );
  };
  const sortSlotContent = async (data: ISortedSlotContentList[]) => {
    dispatch(rdxSortSlotContent({ data }));
  };
  const switchChange = async (event: boolean, data: ISwitchBindPP) => {
    dispatch(rdxSwitchedList({ event: event, data: data }));
  };
  const switchedListToPPList = async () => {
    dispatch(rdxSwitchedListToPPlist());
  };
  return {
    allContentList,
    clickPpsa,
    addedPPList,
    importedPP,
    clickedPpId,
    fetchSlotContent,
    getSlotContentList,
    searchContentList,
    slotContentList,
    toggleSwitch,
    deletePP,
    saveSlotContent,
    sortSlotContent,
    refreshTimeChange,
    countChange,
    slotPpCountChange,
    panelState,
    addPPToSlot,
    showSlotContents,
    editSlotContents,
    clearPanel2,
    selectedSlot,
    importPPToSlot,
    showPPToP2,
    copyContentSlot,
    showPPSwitchToP2,
    shareContent,
    clearContentEditState,
    switchChange,
    deleteContent,
    changeContentSort,
    saveSlotContentList,
    switchedListToPPList,
  } as unknown as IUseContentReturn;
};
export default useContent;
