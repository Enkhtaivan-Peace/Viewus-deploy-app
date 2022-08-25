import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import Http, { IRes } from "commons/Http";
import {
  IFetchContentSlot,
  IReqPostSlotContent,
  IResSaveSlotContent,
  IResSlotContentList,
  ISlotContentFetch,
  ISlotContentSearch,
  ISortedSlotContentList,
  ICopyContentSlot,
  IBindedPPs,
  ISwitchBindPP,
  SortDirection,
  PanelState,
} from "./contentVo";
import { createAppThunk } from "../../../store/common";
import { API_CONTENT, API_SLOT } from "../../../config/api";

const name = "content";
export interface IContentState {
  clickedPpId: number;
  slotContentList: IResSlotContentList[];
  allContentList: IResSlotContentList[];
  slotContent: IFetchContentSlot[];
  selectedSlot?: IFetchContentSlot;
  clickedSlotType?: string;
  switchedList: ISwitchBindPP[];
  addedPPList?: string | number[];
  importedPP?: string | number;
  copySlotContent?: ICopyContentSlot;
  panelState?: PanelState;
  slot_id?: number;
}

export const apiFetchContent = createAppThunk<IContentState, any>(
  `${name}/apiFetchContent`,
  async (params, thunkApi) => {
    const res = await Http.get<IRes<IContentState>>(`/slot/${params}`, params);
    thunkApi.dispatch(
      rdxFetchSlotContent({
        value: res.data?.content as IContentState,
      })
    );
    return res.data;
  }
);

export const apiGSlotContentList = createAppThunk<
  IResSlotContentList[],
  ISlotContentFetch
>(`${name}/apiGSlotContentList`, async (params, thunkApi) => {
  const res = await Http.get<IRes<IResSlotContentList[]>>(
    `${API_SLOT}${API_CONTENT}`,
    {
      params,
    }
  );
  console.log("apiGSlotContentList", res);
  thunkApi.dispatch(rdxSetContentList(res.data.content || []));
  return res.data;
});

export const apiPostSlotContentList = createAppThunk<IReqPostSlotContent, any>(
  `${name}/apiSortSlotContent`,
  async (params, thunkApi) => {
    const res = await Http.post<IRes<IReqPostSlotContent>>(
      `${API_SLOT}${API_CONTENT}`,
      params
    );
    console.log("apiPostSlotContentList: ", res);
    return res.data;
  }
);

export const apiSearchSlotContentList = createAppThunk<
  IResSlotContentList[],
  ISlotContentSearch
>(`${name}/apiGSlotContentList`, async (params, thunkApi) => {
  const res = await Http.get<IRes<IResSlotContentList[]>>(API_CONTENT, {
    params,
  });
  console.log("apiSearchSlotContentList", res);
  thunkApi.dispatch(rdxSetAllContentList(res.data.content || []));
  return res.data;
});
export const apiSaveSlotContent = createAppThunk<IResSaveSlotContent, any>(
  `${name}/apiSaveSlotContent`,
  async (params, thunkApi) => {
    const res = await Http.post<IRes<IResSaveSlotContent>>(`/slot`, {
      params,
    });
    thunkApi.dispatch(rdxSaveSlotContent(params));
    return res.data;
  }
);

export const apiSlotCopy = createAppThunk<ICopyContentSlot, any>(
  `${name}/apiSlotCopy`,
  async (params, thunkApi) => {
    const res = await Http.get<IRes<ICopyContentSlot>>(
      `/slot/copy?pp_id=${params}`,
      { params }
    );
    thunkApi.dispatch(
      rdxCopySlotContent({
        value: res.data?.content as ICopyContentSlot,
      })
    );
    return res.data;
  }
);

const contentSlice = createSlice({
  name,
  initialState: {
    isOpenLayout: false,
    panel1Content: undefined,
    panel2Content: undefined,
    clickedPpId: 0,
    selectedSlot: undefined,
    slotContent: [],
    slotContentList: [],
    allContentList: [],
    switchedList: [],
    slot_id: 0,
  } as IContentState,
  reducers: {
    rdxClickPp(state: IContentState, action: PayloadAction<{ value: number }>) {
      state.clickedPpId = action.payload.value;
      state.panelState = PanelState.slot;
    },
    rdxImportPP2Slot(
      state: IContentState,
      action: PayloadAction<string | number>
    ) {
      state.importedPP = action.payload;
    },
    rdxAddPP2Slot(
      state: IContentState,
      action: PayloadAction<string | number[]>
    ) {
      state.addedPPList = action.payload;
      state.panelState = PanelState.addPP;
    },
    rdxShowSlotContents(
      state: IContentState,
      action: PayloadAction<IFetchContentSlot>
    ) {
      state.selectedSlot = action.payload;
      state.panelState = PanelState.contents;
      console.log("rdxShowSlotContents", action.payload);
    },
    rdxEditSlotContents(state: IContentState, action: PayloadAction) {
      state.panelState = PanelState.editContents;
    },
    rdxShowImportPP(state: IContentState, action: PayloadAction) {
      state.panelState = PanelState.importPP;
    },
    rdxShowAddPP(
      state: IContentState,
      action: PayloadAction<{ value: IBindedPPs[]; id: number }>
    ) {
      state.panelState = PanelState.addPP;
      state.switchedList = action.payload.value;
      state.slot_id = action.payload.id;
    },
    rdxClearPanel2(state: IContentState, action: PayloadAction) {
      state.panelState = PanelState.slot;
    },
    rdxClearContentEditState(state: IContentState, action: PayloadAction) {
      state.panelState = PanelState.contents;
    },
    rdxFetchSlotContent(
      state: IContentState,
      action: PayloadAction<{ value: any }>
    ) {
      state.slotContent = action.payload.value;
    },
    rdxSetContentList(
      state: IContentState,
      action: PayloadAction<IResSlotContentList[]>
    ) {
      action.payload.sort((a, b) => a.sort - b.sort);
      state.slotContentList = action.payload;
    },
    rdxSetAllContentList(
      state: IContentState,
      action: PayloadAction<IResSlotContentList[]>
    ) {
      state.allContentList = action.payload;
    },
    rdxToggleSwitch(
      state: IContentState,
      action: PayloadAction<{ value: any }>
    ) {
      state.slotContent.map(slot => {
        if (slot.slot_id === action.payload.value) {
          if (slot.use_flag === 1) {
            slot.use_flag = 0;
          } else {
            slot.use_flag = 1;
          }
        }
      });
    },
    rdxDelete(
      state: IContentState,
      action: PayloadAction<{ slot_id: number; pp_id: number }>
    ) {
      state.slotContent.map(el => {
        if (el.slot_id === action.payload.slot_id) {
          el.binded_pps.map(el => {
            if (el.pp_id === action.payload.pp_id) {
              el.bind_crud = "delete";
            }
          });
        }
      });
    },
    rdxCopySlotContent(
      state: IContentState,
      action: PayloadAction<{ value: ICopyContentSlot }>
    ) {
      state.copySlotContent = action.payload.value;
    },
    rdxSaveSlotContent(
      state: IContentState,
      action: PayloadAction<{ value: IFetchContentSlot[] }>
    ) {
      state.slotContent = action.payload.value;
    },
    rdxRefreshTimeChange(
      state: IContentState,
      action: PayloadAction<{ slot_id: number; newRefreshTime: number }>
    ) {
      state.slotContent.map(slot => {
        if (slot.slot_id === action.payload.slot_id) {
          slot.refresh_time = action.payload.newRefreshTime;
        }
      });
    },
    rdxCountChange(
      state: IContentState,
      action: PayloadAction<{ slot_id: number; newSlotCount: number }>
    ) {
      state.slotContent.map(slot => {
        if (slot.slot_id === action.payload.slot_id) {
          slot.slot_count = action.payload.newSlotCount;
        }
      });
    },
    rdxShareContent(
      state: IContentState,
      action: PayloadAction<{ id: number }>
    ) {
      for (let i in state.allContentList) {
        let content = state.allContentList[i];
        if (content.content_id === action.payload.id) {
          content.use_flag = true;
          state.slotContentList.push(content);
          break;
        }
      }
    },
    rdxDeleteContent(
      state: IContentState,
      action: PayloadAction<{ id: number }>
    ) {
      for (let i = 0; i < state.slotContentList.length; i++) {
        let content = state.slotContentList[i];
        if (content.content_id === action.payload.id) {
          console.log("rdxDeleteContent", action.payload.id, i);
          state.slotContentList.splice(i, 1);
          break;
        }
      }
    },
    rdxChangeContentSort(
      state: IContentState,
      action: PayloadAction<{ id: number; direction: SortDirection }>
    ) {
      for (let i = 0; i < state.slotContentList.length; i++) {
        let content = state.slotContentList[i];
        if (content.content_id === action.payload.id) {
          const sort = (content.sort += action.payload.direction);
          const neightborIdx = (i += action.payload.direction);
          if (sort >= 0) {
            state.slotContentList[i].sort = sort;
          }
          if (
            neightborIdx >= 0 &&
            neightborIdx < state.slotContentList.length
          ) {
            state.slotContentList[neightborIdx].sort -=
              action.payload.direction;
          }
          console.log("sort", sort, neightborIdx);
          break;
        }
      }

      state.slotContentList.sort((a, b) => a.sort - b.sort);
    },
    rdxSlotPpCountChange(
      state: IContentState,
      action: PayloadAction<{
        slot_id: number;
        slot_pp_id: number;
        newSlotPpCount: number;
      }>
    ) {
      state.slotContent.map(slot => {
        if (slot.slot_id === action.payload.slot_id) {
          slot.binded_pps.map(sl => {
            if (sl.pp_id === action.payload.slot_pp_id) {
              sl.slot_pp_count = action.payload.newSlotPpCount;
              sl.bind_crud = "update";
            }
          });
        }
      });
    },
    rdxSortSlotContent(
      state: IContentState,
      action: PayloadAction<{ data: ISortedSlotContentList[] }>
    ) {
      console.log("SORT REDUX FUNCTION DOTROOS: ", action.payload.data);
    },
    rdxSwitchedList(
      state: IContentState,
      action: PayloadAction<{ event: boolean; data: ISwitchBindPP }>
    ) {
      if (action.payload.event === true) {
        state.switchedList.push(action.payload.data);
      } else {
        state.switchedList = state.switchedList.filter(
          el => el.pp_id !== action.payload.data.pp_id
        );
      }
    },
    rdxSwitchedListToPPlist(state: IContentState, action: PayloadAction) {
      state.slotContent.map(el => {
        if (el.slot_id === state.slot_id) {
          el.binded_pps = state.switchedList;
        }
      });
    },
  },
});

export const {
  rdxClickPp,
  rdxAddPP2Slot,
  rdxImportPP2Slot,
  rdxEditSlotContents,
  rdxShowSlotContents,
  rdxFetchSlotContent,
  rdxSetContentList,
  rdxToggleSwitch,
  rdxDelete,
  rdxSaveSlotContent,
  rdxRefreshTimeChange,
  rdxCountChange,
  rdxSlotPpCountChange,
  rdxClearPanel2,
  rdxClearContentEditState,
  rdxShowImportPP,
  rdxShowAddPP,
  rdxSortSlotContent,
  rdxSetAllContentList,
  rdxShareContent,
  rdxCopySlotContent,
  rdxSwitchedList,
  rdxDeleteContent,
  rdxChangeContentSort,
  rdxSwitchedListToPPlist,
} = contentSlice.actions;
export default contentSlice.reducer;
