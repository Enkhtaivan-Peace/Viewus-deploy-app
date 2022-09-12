import React, { FC, useState, useEffect } from "react";
import { Wrapper, Position } from "styles/components";
import Customer from "pages/CustomersPage/Customer";
import LoadMoreButton from "../../components/ui/LoadMoreButton";
import useCustomers from "./store/customersHook";
import { usePageContext } from "../pageCtx/PageContext";
import ErrorView from "pages/ContentPage/ErrorView";
const DisplayCustomers: FC<any> = () => {
  const { fetchCustomers, data } = useCustomers();
  const { page, length, customerLength, shouldUpdate } = usePageContext();
  useEffect(() => {
    let url = `page=${page}&length=${customerLength}`;
    fetchCustomers(url);
  }, [page, length, shouldUpdate]);
  return (
    <>
      {data?.length > 0 ? (
        <Wrapper grid padding="20px 0 0 0" gap="20px 10px">
          {data?.map((customer: any, idx: number) => (
            <Customer key={idx} {...customer} />
          ))}
        </Wrapper>
      ) : (
        <ErrorView />
      )}
      <Position margin="26px 0 17px">
        {data?.length >= customerLength! && (
          <LoadMoreButton text={"더보기"} perFetch={3} />
        )}
      </Position>
    </>
  );
};

export default React.memo(DisplayCustomers);
