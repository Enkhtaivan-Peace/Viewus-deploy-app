import React, { FC } from "react";
import { CusText } from "components/ui/typography";
import { FontFamilyKIND } from "styles/styleds";
import styled from "styled-components";

const Centered = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
`;

const SidebarHeader: FC = (): JSX.Element => {
  return (
    <Centered>
      <CusText text="콘텐츠 AD 관리" font={FontFamilyKIND.BOLD} size="xl" />
      <CusText text="[관리자 이름] 관리자" size="sm" />
    </Centered>
  );
};

export default SidebarHeader;
