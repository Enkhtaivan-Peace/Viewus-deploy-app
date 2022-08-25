import React, { useEffect, useMemo } from "react";
import { Wrapper, Text } from "styles/components";
import useContent from "../store/contentHook";
import ContentItem, {
  ContentType,
} from "../../../components/content/contentItem";
import List from "../../../components/ui/List";
import PanelHeader from "../Panel2/PanelHeader";
import {
  PpSlotBody1,
  OneAirEditBody,
  OneAirTagBody,
  Tag_1,
  TagBody,
} from "../style";
import { slotTypeName } from "../PpSlotBody";

interface ContentListProps {
  type: ContentType.View | ContentType.Edit;
}

const OnairContentList = ({ type }: ContentListProps) => {
  const {
    slotContentList,
    getSlotContentList,
    selectedSlot,
    editSlotContents,
    clearPanel2,
  } = useContent();

  useEffect(() => {
    getSlotContentList(selectedSlot?.slot_id);
  }, [selectedSlot]);

  return (
    <PpSlotBody1>
      {type === ContentType.Edit ? (
        <OneAirEditBody>
          <PanelHeader title={`유통중인 콘텐 목록`} text="10/10" />
          <OneAirTagBody>
            <TagBody>
              <Text mgRight={5} size="sm" weight="500px" color="#000">
                PP사이름
              </Text>
              <Tag_1>
                <Text size="sm" color="#000" weight="500px" align="center">
                  4/4
                </Text>
              </Tag_1>
            </TagBody>
            <TagBody>
              <Text mgRight={5} size="sm" weight="500px" color="#000">
                PP사이름
              </Text>
              <Tag_1>
                <Text size="sm" color="#000" weight="500px" align="center">
                  3/3
                </Text>
              </Tag_1>
            </TagBody>
            <TagBody>
              <Text mgRight={5} size="sm" weight="500px" color="#000">
                PP사이름
              </Text>
              <Tag_1>
                <Text size="sm" color="#000" weight="500px" align="center">
                  3/3
                </Text>
              </Tag_1>
            </TagBody>
          </OneAirTagBody>
        </OneAirEditBody>
      ) : (
        <PanelHeader
          title={`${slotTypeName(selectedSlot?.slot_type)} 유통 목록`}
          buttons={[
            { text: "닫기", onClick: clearPanel2 },
            { text: "편집하기", onClick: editSlotContents },
          ]}
        />
      )}
      <Wrapper column padding="10px 0 20px">
        {slotContentList && slotContentList?.length > 0 ? (
          slotContentList?.map((item, idx: number) => (
            <ContentItem
              key={"content" + idx}
              index={idx + 1}
              state={type}
              {...item}
            />
          ))
        ) : (
          <List />
        )}
      </Wrapper>
    </PpSlotBody1>
  );
};

export default OnairContentList;
