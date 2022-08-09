import { useSelector } from "react-redux";
import { State } from "store";
import { useApi } from "store/common";
import { apiPlogin } from "./authR";
import { Grade } from "./authVo";

export interface IUseAuthReturn {
  isLogin: boolean;
  name?: string;
  grade?: Grade;
  company_id?: number;
  login: (id: string, pwd: string) => Promise<number>;
  getToken: (route?: boolean) => Promise<void>;
  errorMessage?: string;
}

/**
 * user 정보 통신 훅 설정
 * @returns {id, uname, login, logout} as IUseLoginReturn;
 */
const useAuth = (): IUseAuthReturn => {
  // 화면상에 표시될 값 설정
  const { isLogin, name, grade, company_id } = useSelector(
    (state: State) => state.auth
  );
  // const { on, off } = useLoading();
  const { apiResult } = useApi();
  /**
   * 로그인 Hook : apiPlogin 를 호출해서 pending, fulfilled, rejected 가 실행되게 처리
   */
  const login = async (id: string, pwd: string): Promise<number> => {
    // on();
    const res = await apiResult(apiPlogin, {
      account: id,
      password: pwd,
    });
    if (res) {
      switch (res.code) {
        case 200:
          return res.code;
        default:
          return res.code;
      }
    } else {
      return 999;
    }
    // off();
  };

  return {
    isLogin,
    name,
    grade,
    company_id,
    login,
  } as IUseAuthReturn;
};

export default useAuth;
