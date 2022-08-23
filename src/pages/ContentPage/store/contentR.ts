import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import Http, { IRes } from "commons/Http";
import {
  ISlotContentFetch,
  IResSlotContentList,
  ISlotContentSearch,
  IFetchContentSlot,
} from "./contentVo";
import { createAppThunk } from "../../../store/common";
import { API_CONTENT, API_SLOT } from "../../../config/api";

const name = "content";
export interface IContentState {
  isOpenLayout: boolean;
  clickedPpId: number;
  slotContentList: IResSlotContentList[];
  slotContent: IFetchContentSlot[];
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
  const res = await Http.get<IRes<IResSlotContentList[]>>(`${API_CONTENT}`, {
    params,
  });
  console.log("apiGSlotContentList", res);
  thunkApi.dispatch(rdxSetContentList(res.data.content || []));
  return res.data;
});

export const apiSearchSlotContentList = createAppThunk<
  IResSlotContentList[],
  ISlotContentSearch
>(`${name}/apiGSlotContentList`, async (params, thunkApi) => {
  const res = await Http.get<IRes<IResSlotContentList[]>>(
    `${API_CONTENT}/search`,
    { params }
  );
  console.log("apiSearchSlotContentList", res);
  thunkApi.dispatch(rdxSetContentList(res.data.content || []));
  return res.data;
});

const contentSlice = createSlice({
  name,
  initialState: {
    isOpenLayout: false,
    clickedPpId: 0,
    slotContent: [],
    slotContentList: [],
  } as IContentState,
  reducers: {
    rdxOpenLayout(state: IContentState, action: PayloadAction<any>) {
      state.isOpenLayout = true;
    },
    rdxCloseLayout(state: IContentState, action: PayloadAction<any>) {
      state.isOpenLayout = false;
    },
    rdxClickPp(state: IContentState, action: PayloadAction<{ value: number }>) {
      state.clickedPpId = action.payload.value;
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
      state.slotContentList = action.payload;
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
          el.binded_pps = el.binded_pps.filter(
            el => el.pp_id !== action.payload.pp_id
          );
        }
      });
    },
  },
});

export const {
  rdxOpenLayout,
  rdxCloseLayout,
  rdxClickPp,
  rdxFetchSlotContent,
  rdxSetContentList,
  rdxToggleSwitch,
  rdxDelete,
} = contentSlice.actions;
export default contentSlice.reducer;
