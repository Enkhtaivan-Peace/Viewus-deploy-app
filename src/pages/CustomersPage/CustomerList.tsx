import React, { FC, useMemo } from "react";
import CustomerNew from "pages/CustomersPage/Customer";
import useLayout from "components/layouts/hooks/useLayout";
import { useNavigate } from "react-router-dom";
import Button from "components/ui/Button";
import { ButtonType, ButtonSize, ButtonColor } from "components/ComponentsType";
import { Wrapper, Title, Text, Position } from "styles/components";
import { customersData } from "./dummyData";
function CustomersPage(): JSX.Element {
  const navigate = useNavigate();
  const { checkPageName, pageName } = useLayout();
  return (
    <Wrapper column>
      <Wrapper
        padding="40px 52px 12px 45px"
        style={{ borderBottom: "1px solid #e0e0e0" }}
      >
        <Position yAxis="space-between">
          <Title size="lg" weight="medium">
            {checkPageName(pageName)}
          </Title>
          <Button
            kinds={ButtonType.NORMAL}
            btnSize={ButtonSize.CUSTOMER}
            color={ButtonColor.CUSTOMER}
            thin={true}
            ellipsis={false}
            text="등록하기"
            onClick={() => navigate("/customers/create")}
          />
        </Position>
      </Wrapper>
      <Wrapper grid padding="20px 0 0 0" gap="20px 10px">
        {customersData.map((customer, idx) => (
          <CustomerNew
            key={idx}
            id={0}
            name={"사용자 이름"}
            email={"abcfasrwr@fastviewkorea.com"}
            date={"등록일 2022.07.28"}
          />
        ))}
      </Wrapper>
      <Text
        mgTop={20}
        mgBottom={17}
        align="center"
        size="xl"
        color="#b4b4b4"
        weight="medium"
      >
        더보기
      </Text>
    </Wrapper>
  );
}

export default CustomersPage;
