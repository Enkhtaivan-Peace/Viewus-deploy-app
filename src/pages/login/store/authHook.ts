import { useSelector } from "react-redux";
import { State } from "store";
import { useApi } from "store/common";
import { apiPlogin } from "./authR";
import { Grade, IResLogin } from "./authVo";
import { useLocal } from "commons/storage/storageHook";

export interface IUseAuthReturn {
  isLogin: boolean;
  name?: string;
  grade?: Grade;
  company_id?: number;
  login: (id: string, pwd: string) => Promise<boolean>;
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
  // const { set } = useLocal();

  /**
   * 로그인 Hook : apiPlogin 를 호출해서 pending, fulfilled, rejected 가 실행되게 처리
   */
  const login = async (email: string, password: string): Promise<any> => {
    // on();
    const res = await apiResult(apiPlogin, {
      email,
      password,
    });
    const token = (res as IResLogin)?.token as string;

    if (token) {
      // set("token", token);
      return true;
    }
    return false;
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
