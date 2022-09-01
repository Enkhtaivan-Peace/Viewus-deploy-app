import React from "react";
import { useNavigate } from "react-router-dom";
import Table from "components/table/table";
import Button from "components/ui/Button";
import { ButtonType, ButtonSize, ButtonColor } from "components/ComponentsType";
import { Position, Wrapper, WhiteLayer } from "styles/components";
import { CusText } from "components/ui/typography";
import { FontFamilyKIND } from "components/ComponentsType";
function PpSaPage(): JSX.Element {
  const navigate = useNavigate();
  return (
    <WhiteLayer>
      <Wrapper column padding="10px">
        <Wrapper padding="30px 45px 15px" borderB>
          <Position yAxis="space-between" widthFull>
            <CusText text="PP사 관리" size="xl" font={FontFamilyKIND.BOLD} />
            <Button
              kinds={ButtonType.NORMAL}
              btnSize={ButtonSize.CUSTOMER}
              color={ButtonColor.CUSTOMER}
              thin={true}
              ellipsis={false}
              text="등록하기"
              disabled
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
