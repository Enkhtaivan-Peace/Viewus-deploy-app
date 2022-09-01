import React, { useRef } from "react";
import InputText from "components/ui/InputText";
import styled from "styled-components";
import Button from "components/ui/Button";
import { ButtonType, ButtonIcon, ButtonColor } from "components/ComponentsType";
import { IconBtn, Wrapper } from "styles/components";

export enum SearchType {
  Round = "round",
  Squircle = "squircle",
}

const IconWrapper = styled.div`
  position: absolute;
  top: 0;
  right: 0;
`;
const Search = styled.form<{
  shape?: string;
  small?: boolean;
}>`
  width: 100%;
  position: relative;
  padding: 0px 8px;
`;

interface SearchInputProps {
  shape?: SearchType;
  placeholder?: string;
  styleType?: string;
  onSubmit: (inputTextValue?: string, searchKind?: string) => void;
  searchKind: string;
  small?: boolean;
}
const SearchInput = ({
  placeholder,
  searchKind,
  shape,
  onSubmit,
  styleType,
  small,
}: SearchInputProps): JSX.Element => {
  const searchTextRef = useRef("");
  const runSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    onSubmit(searchTextRef.current, searchKind);
    e.preventDefault();
  };

  const onValueChange = (value: string) => {
    searchTextRef.current = value;
  };
  return (
    <Search onSubmit={runSearch}>
      {/* <Position> */}
      <Wrapper>
        <InputText
          id="search"
          type="search"
          placeholder={placeholder}
          change={onValueChange}
          shape={shape}
          styleType={styleType}
        />
        <IconWrapper>
          <IconBtn mr="25px" small={small}>
            <Button
              kinds={ButtonType.BORDER}
              iconPosition="center"
              iconName={ButtonIcon.SEARCH}
              color={ButtonColor.SEARCH}
            />
          </IconBtn>
        </IconWrapper>
      </Wrapper>
      {/* </Position> */}
    </Search>
  );
};

export default SearchInput;
