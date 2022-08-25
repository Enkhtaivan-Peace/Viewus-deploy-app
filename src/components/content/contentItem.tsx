/* eslint-disable @typescript-eslint/no-empty-function */
import React, { FC, useMemo } from "react";
import styled from "styled-components";
import {
  IResSlotContentList,
  SortDirection,
} from "../../pages/ContentPage/store/contentVo";
import { IconBtn, Position, Text } from "styles/components";
import moment from "moment";
import {
  ButtonColor,
  ButtonIcon,
  ButtonSize,
  ButtonType,
} from "../ComponentsType";
import Button from "../ui/Button";
import CheckBox, { CheckBoxType } from "../ui/CheckBox";
import SortButton from "../ui/SortButton";
import SVG from "../../styles/svgIcon";
import useContent from "pages/ContentPage/store/contentHook";
const Item = styled.div`
  position: relative;
  height: 60px;
  width: 100%;
  margin: 0 0 0px;
  padding: 5px 20px 5px 11px;
  border-radius: 1px;
  border-bottom: solid 1px #e0e0e0;
  background-color: white;
  display: flex;
  flex-direction: row;
  align-items: center;
`;

const TvIcon = styled.div`
  width: 14px;
  height: 14px;
  margin: 0px 5px 0 0;
  background-image: url(${SVG.TV()});
`;

const Number = styled.div`
  padding: 13px 15px 15px 17px;
`;

const Thumbnail = styled.img`
  width: 77px;
  height: 40px;
  object-fit: cover;
  border-radius: 1px;
  border: solid 1px #ccc;
  overflow: hidden;
`;

const TextWrapper = styled.div`
  min-width: 360px;
  flex-grow: 0;
  flex: 1;
  padding: 5px 11px 5px 10px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const TextEllipsis = styled.p`
  font-size: 8px;
  font-weight: 500;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: var(--fontPrimary);
  font-stretch: normal;
  font-style: normal;
  line-height: normal;
  letter-spacing: normal;
  text-align: left;
`;

const Divider = styled.span`
  padding: 5px 11px 5px 10px;
`;

export enum ContentType {
  View = "view",
  Edit = "edit",
  Share = "share",
}
interface IContentItemProps extends IResSlotContentList {
  state: "view" | "edit" | "share";
  index?: number;
}

const ContentItem: FC<IContentItemProps> = ({
  index,
  thumbnail,
  title,
  content_date,
  pp_id,
  content_id,
  state,
  use_flag,
}) => {
  const { shareContent, deleteContent, changeContentSort } = useContent();
  const formattedDate = useMemo(
    () => (content_date ? moment(content_date).format("YYYY-MM-DD") : ""),
    [content_date]
  );

  const shareItem = () => {
    shareContent(content_id);
  };

  const deleteItem = () => {
    deleteContent(content_id);
  };

  const moveForward = () => {
    changeContentSort(content_id, SortDirection.up);
  };

  const moveBackward = () => {
    changeContentSort(content_id, SortDirection.down);
  };

  return (
    <Item>
      {state === ContentType.Share ? (
        <CheckBox
          type={CheckBoxType.Round}
          disabled
          name="grideCheckbox"
          value={use_flag}
        />
      ) : (
        <Number>
          <Text size={"sm"}>{index}</Text>
        </Number>
      )}
      <Thumbnail src={thumbnail} />
      <TextWrapper>
        <TextEllipsis>{title}</TextEllipsis>
        <Position yAxis={"left"} margin={"6px 0px"}>
          <TvIcon />
          <Text size={"sm"} mgTop={4}>
            {pp_id}
            <Divider>|</Divider>
            PP 전체 카테고리
            <Divider>|</Divider>
            {formattedDate}
          </Text>
        </Position>
      </TextWrapper>
      {state === ContentType.Share && (
        <IconBtn width={"56px"}>
          <Button
            kinds={ButtonType.NORMAL}
            iconPosition="center"
            color={ButtonColor.WHITE}
            iconName={ButtonIcon.SHARE}
            onClick={shareItem}
            disabled={use_flag}
            btnSize={ButtonSize.XSM}
          />
        </IconBtn>
      )}
      {state === ContentType.Edit && (
        <Position>
          <IconBtn width={"46px"}>
            <Button
              kinds={ButtonType.NORMAL}
              iconPosition="center"
              color={ButtonColor.WHITE}
              iconName={ButtonIcon.DEL}
              onClick={deleteItem}
              btnSize={ButtonSize.XS}
            />
          </IconBtn>
          <SortButton onSortAsc={moveForward} onSortDesc={moveBackward} />
        </Position>
      )}
    </Item>
  );
};

export default ContentItem;
