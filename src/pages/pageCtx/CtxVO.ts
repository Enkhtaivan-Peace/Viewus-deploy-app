export interface IPageContext {
  page: number;
  length: number;
  shouldUpdate?: boolean;
  setShouldUpdate?: () => void;
  setPage?: (page: number) => void;
  setLength?: (length: number) => void;
}
