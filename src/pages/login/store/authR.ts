import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import Http, { IRes } from "commons/Http";

import { Grade, ILoginFetc, IResLogin } from "./authVo";
import { createAppThunk } from "store/common";
import { rdxRemoveCookie, rdxSetCookie } from "commons/cookies/cookiesR";
import { CookieName } from "../../../store/storageVo";

// 이름 설정
const name = "login";

/**
 * 저장될 유저 정보 인터페이스 설정
 */
export interface IAuth {
  isLogin: boolean;
  name?: string;
  grade?: Grade;
  company_id?: number;
  reference_id?: number;
  token?: string;
}

/**
 * CSR 에서 로그인을 위한 서버통신 액션 함수
 * 비동기 함수를 생성 pending, fulfilled, rejected 를 실행되게
 */
export const apiPlogin = createAppThunk<IResLogin, ILoginFetc>(
  `${name}/apiPlogin`,
  async (params, thunkApi) => {
    const res = await Http.post<IRes<IResLogin>>(`/login`, params);
    thunkApi.dispatch(rdxRemoveCookie(CookieName.AUTH));
    thunkApi.dispatch(
      rdxSetCookie({
        name: CookieName.AUTH,
        value: res.data.content?.token as string,
        expire: "",
      })
    );

    thunkApi.dispatch(
      rdxSetToken({
        value: (res.data as IResLogin)?.token as string,
      })
    );
    return res.data;
  }
);

const loginSlice = createSlice({
  name,
  initialState: { isLogin: false, token: undefined } as IAuth,
  reducers: {
    rdxSetToken(state: IAuth, action: PayloadAction<{ value: string }>) {
      state.isLogin = true;
      state.token = action.payload.value;
    },
  },
});
export const { rdxSetToken } = loginSlice.actions;
// data 를 관리하는 reducer 기본 반환 설정
export default loginSlice.reducer;
