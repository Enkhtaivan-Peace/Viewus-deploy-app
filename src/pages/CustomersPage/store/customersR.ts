import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import Http, { IRes } from "commons/Http";

import {
  ICustomer,
  IResAddCustomer,
  IReqAddCustomer,
  IResEditCustomer,
  IResDeleteCustomer,
} from "./customerVO";
import { createAppThunk } from "store/common";
// import { HttpR } from "../../../commons/Http";
const name = "customer";
export interface ICustomerState {
  data: ICustomer[];
  customer: ICustomer;
  isSuccess: boolean;
}
export const apiFetchCustomers = createAppThunk<ICustomer, any>(
  `${name}/apiCustomerList`,
  async (params, thunkApi) => {
    const res = await Http.get(`/user/list?${params}`, params);
    console.log("redux res", res.data.content);
    thunkApi.dispatch(
      rdxFetchCustomers({
        value: res.data.content as ICustomer[],
      })
    );
    return res.data;
  }
);
export const apiFetchCustomerById = createAppThunk<ICustomer, any>(
  `${name}/apiFetchCustomerById`,
  async (params, thunkApi) => {
    const res = await Http.get(`/user/${params}`, params);
    thunkApi.dispatch(
      rdxFetchCustomerById({
        value: res.data.content,
      })
    );
    return res.data;
  }
);
export const apiAddCustomer = createAppThunk<IResAddCustomer, any>(
  `${name}/apiAddCustomer`,
  async (params, thunkApi) => {
    const res = await Http.post<IRes<IResAddCustomer>>(`/user`, params);
    thunkApi.dispatch(
      rdxAddCustomer({
        value: res.data.content as any,
      })
    );
    return res.data;
  }
);
export const apiEditCustomer = createAppThunk<IResEditCustomer, any>(
  `${name}/apiEditCustomer`,
  async (params, thunkApi) => {
    const res = await Http.put<IRes<IResEditCustomer>>(`/user/`, params);
    thunkApi.dispatch(
      rdxEditCustomer({
        value: res.data as any,
      })
    );
    return res.data;
  }
);
export const apiDeleteCustomer = createAppThunk<IResDeleteCustomer, any>(
  `${name}/apiDeleteCustomer`,
  async (params, thunkApi) => {
    const res = await Http.delete<IRes<IResDeleteCustomer>>(
      `/user/${params}`,
      params
    );
    thunkApi.dispatch(
      rdxDeleteCustomer({
        value: res.data as any,
      })
    );
    return res.data;
  }
);

const customerSlice = createSlice({
  name,
  initialState: {
    data: [] as Array<ICustomer>,
    customer: {} as ICustomer,
    isSuccess: false,
  } as ICustomerState,
  reducers: {
    rdxFetchCustomers(
      state: { data: ICustomer[] },
      action: PayloadAction<{ value: Array<ICustomer> }>
    ) {
      state.data = action.payload.value;
    },
    rdxFetchCustomerById(
      state: { customer: ICustomer },
      action: PayloadAction<{ value: ICustomer }>
    ) {
      state.customer = action.payload.value;
    },
    rdxAddCustomer(
      state: ICustomerState,
      action: PayloadAction<{ value: any }>
    ) {
      state.isSuccess = true;
    },
    rdxEditCustomer(
      state: ICustomerState,
      action: PayloadAction<{ value: any }>
    ) {
      state.isSuccess = true;
    },
    rdxDeleteCustomer(
      state: ICustomerState,
      action: PayloadAction<{ value: any }>
    ) {
      state.isSuccess = true;
    },
  },
});

export const {
  rdxFetchCustomers,
  rdxFetchCustomerById,
  rdxAddCustomer,
  rdxEditCustomer,
  rdxDeleteCustomer,
} = customerSlice.actions;
export default customerSlice.reducer;
