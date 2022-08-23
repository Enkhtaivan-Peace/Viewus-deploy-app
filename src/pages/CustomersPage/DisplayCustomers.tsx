import React, { FC, useState, useEffect } from "react";
import { Wrapper, Position } from "styles/components";
import Customer from "pages/CustomersPage/Customer";
import LoadMoreButton from "../../components/ui/LoadMoreButton";
import useCustomers from "./store/customersHook";
import { usePageContext } from "../pageCtx/PageContext";
const DisplayCustomers: FC<any> = () => {
  const { fetchCustomers, data } = useCustomers();
  const { page, length, shouldUpdate } = usePageContext();
  console.log("data", data);
  useEffect(() => {
    let url = `page=${page}&length=${length}`;
    fetchCustomers(url);
  }, [page, length, shouldUpdate]);
  return (
    <>
      <Wrapper grid padding="20px 0 0 0" gap="20px 10px">
        {data?.length > 0 ? (
          data?.map((customer: any, idx: number) => (
            <Customer key={idx} {...customer} />
          ))
        ) : (
          <div>no records</div>
        )}
      </Wrapper>
      <Position>
        {data?.length >= length && <LoadMoreButton text={"더보기"} />}
      </Position>
    </>
  );
};

export default DisplayCustomers;
