export interface IPageContext {
  page: number;
  length: number;
  customerLength?: number;
  shouldUpdate?: boolean;
  checkedList?: ICheckedItem[];
  setCheckedList?: (checkedList: any) => void;
  setShouldUpdate?: () => void;
  setPage?: (page: number) => void;
  setLength?: (length: number) => void;
  setCustomerLength?: (length: number) => void;
}
export interface ICheckedItem {
  id: number;
  name: string;
}
