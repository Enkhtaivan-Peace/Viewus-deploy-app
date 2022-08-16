export interface ICustomer {
  id: number;
  user_name: string;
  email: string;
  created_at: Date;
  updated_at: Date;
}
export interface IReqAddCustomer {
  user_name: string;
  email: string;
  password: string;
}
export interface IResAddCustomer {
  code: number;
  message: string;
}
export interface IResEditCustomer {
  id?: number;
  user_name?: string;
  email?: string;
  password?: string;
}
export interface IResDeleteCustomer {
  id: number;
}
