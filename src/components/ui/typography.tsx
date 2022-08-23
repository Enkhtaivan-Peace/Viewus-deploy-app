import React, { FC } from "react";
import { Text, Title } from "styles/components";
import { FontFamilyKIND, Size } from "styles/styleds";
interface TypoProps {
  text: string;
  type?: string;
  font?: string;
  color?: string;
  size?: string;
  weight?: string;
}

export const CusText: FC<TypoProps> = ({
  text,
  font,
  size,
  color,
}): JSX.Element => {
  return (
    <Text size={size} font={font} color={color}>
      {text}
    </Text>
  );
};
