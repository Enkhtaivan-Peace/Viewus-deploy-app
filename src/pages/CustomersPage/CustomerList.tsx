import React from "react";
import useLayout from "components/layouts/hooks/useLayout";
import { useNavigate } from "react-router-dom";
import Button from "components/ui/Button";
import { ButtonType, ButtonSize, ButtonColor } from "components/ComponentsType";
import { Wrapper, Title, Position, WhiteLayer } from "styles/components";
import DisplayCustomers from "./DisplayCustomers";
import { CusText } from "components/ui/typography";
import { FontFamilyKIND } from "components/ComponentsType";

function CustomersPage(): JSX.Element {
  const navigate = useNavigate();
  const { checkPageName, pageName } = useLayout();

  return (
    <WhiteLayer padding="10px">
      <Wrapper column>
        <Wrapper padding="30px 45px 15px" borderB>
          <Position yAxis="space-between" widthFull>
            <CusText
              text={checkPageName(pageName)}
              size="xl"
              font={FontFamilyKIND.BOLD}
            />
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

export default React.memo(CustomersPage);
