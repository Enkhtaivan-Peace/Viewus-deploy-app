import React, { FC, useMemo } from "react";
import {
  ButtonColor,
  ButtonShape,
  ButtonSize,
  ButtonType,
} from "components/ComponentsType";
import Button from "components/ui/Button";
import { useNavigate } from "react-router-dom";
import { Item, Wrapper } from "styles/components";
import moment from "moment";
import styled from "styled-components";
import {
  ButtonState,
  PopupCallBackParam,
} from "commons/popup/store/absPopupVo";
import { ICustomer } from "./store/customerVO";
import useCustomers from "./store/customersHook";
import { usePageContext } from "../pageCtx/PageContext";
import { useDeletePopup } from "../../components/popup/popupHook";
import { CusText } from "components/ui/typography";
import { useIconPopup } from "components/popup/popupHook";

const CustomerBtn = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 17px;
  width: 100%;
`;
const Customer: FC<ICustomer> = ({ id, user_name, email, created_at }) => {
  const navigate = useNavigate();
  const { deleteCustomer } = useCustomers();
  const { openDeletePopup } = useDeletePopup();
  const { setShouldUpdate } = usePageContext();

  const runDeleteCustomer = async (state: PopupCallBackParam) => {
    if (state === ButtonState.OK) {
      const resCode = await deleteCustomer(id);
      if (resCode === 200) {
        setShouldUpdate!();
      }
    }
    return;
  };

  const formattedDate = useMemo(
    () => (created_at ? moment(created_at).format("YYYY-MM-DD") : ""),
    [created_at]
  );
  const { showIconPopup } = useIconPopup();
  const handleDelete = () => {
    // openDeletePopup(
    //   `[${user_name}]`,
    //   "./images/pop_ico_del.png",
    //   "삭제 하시겠습니까?",
    //   runDeleteCustomer
    // );
    showIconPopup(
      "delete",
      "./images/pop_ico_del.png",
      "삭제 하시겠습니까?",
      [
        { text: "취소", state: ButtonState.NO },
        { text: "삭제", state: ButtonState.OK },
      ],
      runDeleteCustomer,
      `[${user_name}]`,
      true
    );
  };

  return (
    <Item
      padding="custom"
      customPad="25px 22px 25px 35px"
      borderRadius="5px"
      border=" solid 1px #e0e0e0"
    >
      <CusText size="lg" text={user_name} />
      <Wrapper>
        <CusText size="lg" text={email} />
        <CustomerBtn>
          <Button
            kinds={ButtonType.NORMAL}
            btnSize={ButtonSize.CUSTCARD}
            btnShape={ButtonShape.Round}
            color={ButtonColor.WHITE}
            thin={false}
            ellipsis={true}
            text="삭제"
            onClick={handleDelete}
          />
          <Button
            kinds={ButtonType.BORDER}
            btnSize={ButtonSize.CUSTCARD_1}
            btnShape={ButtonShape.Round}
            color={ButtonColor.DARK}
            thin={false}
            ellipsis={true}
            text="수정"
            onClick={() => navigate(`/customers/${id}/edit`)}
          />
        </CustomerBtn>
      </Wrapper>
      <CusText text={`등록일 ${formattedDate}`} size="lg" />
    </Item>
  );
};

export default React.memo(Customer);
