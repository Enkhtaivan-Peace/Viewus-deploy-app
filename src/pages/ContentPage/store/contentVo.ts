export enum SortDirection {
  up = -1,
  down = 1,
}

export interface IFetchContentSlot {
  slot_id: number;
  slot_type: string;
  slot_count: number;
  use_flag: number;
  refresh_time: number;
  binded_pps: IBindedPPs[];
}
export interface IBindedPPs {
  bind_id?: number;
  pp_id: number;
  pp_name?: string;
  slot_pp_count?: number;
  bind_crud?: string;
}

export interface ICopyContentSlot {
  slot_id: number;
  slot_type: string;
  script_dom: string;
  binded_pps: ICopyBindedPps[];
}
export interface ICopyBindedPps {
  bind_id: number;
  pp_id: number;
  pp_name: string;
  slot_pp_count: number;
}

export interface ISwitchBindPP {
  pp_id: number;
  pp_name?: string;
  bind_crud?: string;
  slot_pp_count?: number;
  bind_id?: number;
}

export interface IResSaveSlotContent {
  code: number;
  message: string;
}

/**
 * 서버와 통신할때 필요한 정보
 */
export interface IReqPostSlotContent {
  slot_id: number;
  will_modify_contents: IResSlotContentList[];
}

export type IResSlotContentList = {
  title: string;
  thumbnail: string;
  link: string;
  excerpt: string;
  content_date: string;
  create_user_id: number;
  sort: number;
  slot_id: number;
  slot_pp_id: number;
  content_id: number;
  pp_slot_map_id: number;
  pp_id: number;
  slot_pp_count: number;
  use_flag: boolean;
};
export type ISlotContentFetch = {
  slot_id: string | number;
};
export type ISlotContentSearch = {
  slot_id: string | number;
  keyword?: string;
  pp_id?: string;
};

export enum PanelState {
  slot = "slot",
  addPP = "addPP",
  importPP = "importPP",
  contents = "contents",
  editContents = "editContents",
}

export interface ISortedSlotContentList {
  slot_id: number;
  pp_id: number;
  slot_pp_id: number;
  content_id: number;
  title: string;
  link: string;
  thumbnail: string;
  excerpt: string;
  content_date: string;
  sort: number;
}
