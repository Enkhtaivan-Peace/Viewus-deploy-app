import { ButtonColor, ButtonSize, ButtonType } from "components/ComponentsType";
import Button from "components/ui/Button";
import React, { FC } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Item, Text, Wrapper } from "styles/components";
import styled from "styled-components";
import { rdxPopupOpen } from "commons/popup/store/popupR";
import { AbsPopupType } from "commons/popup/AbsPopupType";
import { ButtonState } from "commons/popup/store/absPopupVo";
import { useDeletePopup, useImagePopup } from "components/popup/popupHook";
interface ICustomer {
  id: number;
  name: string;
  email: string;
  date: string;
}
const CustomerBtn = styled.div`
  display: flex;
  justify-content: right;
  gap: 17px;
  width: 100%;
`;
const CustomerNew: FC<ICustomer> = ({ id, name, email, date }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { openDeletePopup } = useDeletePopup();
  const deletePopup = () => {
    openDeletePopup();
  };
  const handleDelete = () => {
    console.log("delete button clicked ...");
    dispatch(
      rdxPopupOpen({
        type: AbsPopupType.CONFIRM,
        title: "[사용자 이름]",
        data: "삭제 하시겠습니까?",
        width: 400,
        isClose: true,
        buttons: [
          { text: "취소", state: ButtonState.OK },
          { text: "삭제", state: ButtonState.NO },
        ],
        callBack: () => console.log("popup callback function"),
      })
    );
  };
  return (
    <Item
      padding="custom"
      customPad="25px 22px 25px 35px"
      borderRadius="5px"
      border=" solid 1px #e0e0e0"
    >
      <Text mgBottom={15} size="lg" weight="medium" color="#363636">
        {name}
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
            onClick={() => deletePopup()}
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
        {date}
      </Text>
    </Item>
  );
};

export default CustomerNew;
