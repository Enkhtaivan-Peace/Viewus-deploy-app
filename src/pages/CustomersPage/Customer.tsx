import React, { FC } from "react";
import { ButtonColor, ButtonSize, ButtonType } from "components/ComponentsType";
import Button from "components/ui/Button";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Item, Text, Wrapper } from "styles/components";
import styled from "styled-components";
import { rdxPopupOpen } from "commons/popup/store/popupR";
import { AbsPopupType } from "commons/popup/AbsPopupType";
import {
  ButtonState,
  IPopupState,
  PopupCallBackParam,
} from "commons/popup/store/absPopupVo";
import { ICustomer } from "./store/customerVO";
import useCustomers from "./store/customersHook";
import { usePageContext } from "../pageCtx/PageContext";
import { useDeletePopup } from "../../components/popup/popupHook";

const CustomerBtn = styled.div`
  display: flex;
  justify-content: right;
  gap: 17px;
  width: 100%;
`;
const Customer: FC<ICustomer> = ({
  id,
  user_name,
  email,
  created_at,
  updated_at,
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { deleteCustomer } = useCustomers();
  const { openDeletePopup } = useDeletePopup();
  const { setShouldUpdate } = usePageContext();

  const runDeleteCustomer = async (state: PopupCallBackParam) => {
    console.log("runDeleteCustomer", state);
    if (state === ButtonState.OK) {
      const resCode = await deleteCustomer(id);
      if (resCode === 200) {
        setShouldUpdate!();
      }
    }
    return;
  };

  const handleDelete = () => {
    openDeletePopup("삭제 하시겠습니까?", `[${user_name}]`, runDeleteCustomer);
  };

  return (
    <Item
      padding="custom"
      customPad="25px 22px 25px 35px"
      borderRadius="5px"
      border=" solid 1px #e0e0e0"
    >
      <Text mgBottom={15} size="lg" weight="medium" color="#363636">
        {user_name}
      </Text>
      <Wrapper>
        <Text mgBottom={15} size="lg" weight="medium" color="#363636">
          {email}
        </Text>
        <CustomerBtn>
          <Button
            kinds={ButtonType.NORMAL}
            btnSize={ButtonSize.CUSTCARD}
            color={ButtonColor.WHITE}
            thin={false}
            ellipsis={true}
            text="삭제"
            onClick={handleDelete}
          />
          <Button
            kinds={ButtonType.BORDER}
            btnSize={ButtonSize.CUSTCARD_1}
            color={ButtonColor.DARK}
            thin={false}
            ellipsis={true}
            text="수정"
            onClick={() => navigate(`/customers/${id}/edit`)}
          />
        </CustomerBtn>
      </Wrapper>
      <Text size="lg" weight="medium" color="#363636">
        <>등록일 {created_at}</>
      </Text>
    </Item>
  );
};

export default Customer;
