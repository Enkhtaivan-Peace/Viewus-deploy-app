import React, { ReactNode } from "react";
import styled from "styled-components";
import Button from "components/ui/Button";
import { ButtonColor, ButtonSize, ButtonType } from "components/ComponentsType";
import {
  ItemIndex,
  TableItemName,
  TableItemDomain,
  TableItemRegisterDate,
  TableItemContent,
  TableItemManage,
  ContainerDiv,
  BorderDiv,
  EmptyTable,
} from "styles/frontStyles";

const TableCustom = (props: any) => {
  return (
    <div style={{ fontFamily: "Inter", fontSize: 14 }}>
      <ContainerDiv>
        <ItemIndex>번호</ItemIndex>
        <TableItemName>이름</TableItemName>
        <TableItemDomain>도메인</TableItemDomain>
        <TableItemRegisterDate>등록일</TableItemRegisterDate>
        <TableItemContent>콘텐츠 크롤링</TableItemContent>
        <TableItemManage>관리</TableItemManage>
      </ContainerDiv>
      <BorderDiv />
      {props.data ? (
        (props.data || []).map((elment: any, idx: any) => (
          <div key={"item" + idx}>
            <ContainerDiv>
              <ItemIndex>{idx + 1}</ItemIndex>
              <TableItemName>{elment.name}</TableItemName>
              <TableItemDomain>{elment.domain}</TableItemDomain>
              <TableItemRegisterDate>{elment.regDate}</TableItemRegisterDate>
              <TableItemContent>{elment.content}</TableItemContent>
              <TableItemManage>
                <Button
                  btnSize={ButtonSize.CUSTCARD}
                  text="삭제"
                  kinds={ButtonType.NORMAL}
                  color={ButtonColor.WHITE}
                  thin={false}
                  ellipsis={true}
                />
                <Button
                  color={ButtonColor.WHITE}
                  btnSize={ButtonSize.CUSTCARD_1}
                  text="수정"
                />
              </TableItemManage>
            </ContainerDiv>
            <BorderDiv />
          </div>
        ))
      ) : (
        <EmptyTable>등록된 정보가 없습니다.</EmptyTable>
      )}
    </div>
  );
};
export default TableCustom;
