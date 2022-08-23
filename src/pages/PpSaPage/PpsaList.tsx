import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Table from "components/table/table";
import Button from "components/ui/Button";
import { ButtonType, ButtonSize, ButtonColor } from "components/ComponentsType";
import { Position, Title, Wrapper, WhiteLayer } from "styles/components";
function PpSaPage(): JSX.Element {
  const navigate = useNavigate();
  return (
    <WhiteLayer>
      <Wrapper column padding="10px">
        <Wrapper padding="40px 52px 12px 45px" borderB="1px solid #e0e0e0">
          <Position yAxis="space-between" width="100%">
            <Title size="lg" weight="medium">
              사용자 등록
            </Title>
            <Button
              kinds={ButtonType.NORMAL}
              btnSize={ButtonSize.CUSTOMER}
              color={ButtonColor.CUSTOMER}
              thin={true}
              ellipsis={false}
              text="등록하기"
              onClick={() => navigate("/pp/create")}
            />
          </Position>
        </Wrapper>
        <Wrapper column padding="40px 0 50px 0">
          <Table />
        </Wrapper>
      </Wrapper>
    </WhiteLayer>
  );
}

export default PpSaPage;
