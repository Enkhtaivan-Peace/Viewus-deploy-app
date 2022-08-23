export interface IPageContext {
  page: number;
  length: number;
  shouldUpdate?: boolean;
  checkedList?: ICheckedItem[];
  setCheckedList?: (checkedList: any) => void;
  setShouldUpdate?: () => void;
  setPage?: (page: number) => void;
  setLength?: (length: number) => void;
}
export interface ICheckedItem {
  id: number;
  name: string;
}
