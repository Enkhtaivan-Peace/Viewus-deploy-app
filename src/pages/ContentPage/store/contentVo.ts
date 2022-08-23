export interface ISlotDo {
  isOpen: boolean;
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
  bind_id: number;
  pp_id: number;
  pp_name: string;
  slot_pp_count: number;
}
/**
 * 서버와 통신할때 필요한 정보
 */
export type IResSlotContentList = {
  id: number;
  title: string;
  thumbnail: string;
  link: string;
  excerpt: string;
  content_date: string;
  create_user_id: number;
  sort: number;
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
};
