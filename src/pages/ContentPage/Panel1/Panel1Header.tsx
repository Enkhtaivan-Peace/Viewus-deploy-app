import Button from "components/ui/Button";
import React from "react";
import { Title } from "styles/components";
import { ButtonType, ButtonSize, ButtonColor } from "components/ComponentsType";
import { ButtonBody, DividerPpName, HeaderTitleBox } from "../style";
import useContent from "../store/contentHook";
const Panel1Header = (props: any) => {
  const { showPPToP2 } = useContent();
  return (
    <>
      <HeaderTitleBox>
        <Title>{props.headerName}</Title>
        <ButtonBody>
          <Button
            text="초기화"
            thin
            kinds={ButtonType.BORDER}
            btnSize={ButtonSize.CONTENT}
            color={ButtonColor.DARK}
          />
          <Button
            text="가져오기"
            thin
            onClick={showPPToP2}
            kinds={ButtonType.BORDER}
            btnSize={ButtonSize.CONTENT}
            color={ButtonColor.DARK}
          />
          <Button
            text="슬롯저장"
            thin
            kinds={ButtonType.BORDER}
            btnSize={ButtonSize.CONTENT}
            color={ButtonColor.DARK}
          />
        </ButtonBody>
      </HeaderTitleBox>
      <DividerPpName />
    </>
  );
};

export default Panel1Header;
