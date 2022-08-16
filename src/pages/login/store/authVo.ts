export enum Grade {
  // 스토어
  STORE = "STORE",
  // 공급사
  SUPPLIER = "SUPPLIER",
  SUPER = "SUPER",
  // 소유자
  SYSTEM = "SYSTEM",
}

/**
 * 서버와 통신할때 필요한 정보
 */
export interface ILoginFetc {
  email: string;
  password: string;
}

export interface IData {
  token: string;
}
export interface IResLogin {
  token?: string;
  data?: IData;
}

export interface ITokenInfo {
  name: string;
  grade: Grade;
  company_id: number;
  reference_id: number;
}
