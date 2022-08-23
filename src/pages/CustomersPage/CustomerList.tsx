import React from "react";
import useLayout from "components/layouts/hooks/useLayout";
import { useNavigate } from "react-router-dom";
import Button from "components/ui/Button";
import { ButtonType, ButtonSize, ButtonColor } from "components/ComponentsType";
import { Wrapper, Title, Position, WhiteLayer } from "styles/components";
import DisplayCustomers from "./DisplayCustomers";

function CustomersPage(): JSX.Element {
  const navigate = useNavigate();
  const { checkPageName, pageName } = useLayout();

  return (
    <WhiteLayer padding="10px">
      <Wrapper column>
        <Wrapper padding="40px 52px 12px 45px" borderB="1px solid #e0e0e0">
          <Position yAxis="space-between" width="100%">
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
        <DisplayCustomers />
      </Wrapper>
    </WhiteLayer>
  );
}

export default CustomersPage;
