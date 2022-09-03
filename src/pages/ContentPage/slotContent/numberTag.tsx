import React from "react";
import { CusText } from "components/ui/typography";
import { FontFamilyKIND } from "components/ComponentsType";
import { Tag_1 } from "../style";
interface INumberTag {
  count: number;
  slotLen: number;
  label: string;
}
const NumberTag: React.FC<INumberTag> = ({
  label,
  count,
  slotLen,
}): JSX.Element => {
  const checkSlotLength = (slotLen: any): string => {
    let color = slotLen !== (count as number) ? "#FF0000" : "#000";
    return color;
  };
  const checkText = (): string => {
    return `${slotLen}/${count}`;
  };
  return (
    <>
      <CusText size="sm" text={label} />
      <Tag_1>
        <CusText
          size="sm"
          color={checkSlotLength(slotLen)}
          text={checkText()}
          font={FontFamilyKIND.BOLD}
        />
      </Tag_1>
    </>
  );
};

export default NumberTag;
