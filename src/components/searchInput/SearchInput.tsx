import React, { useRef } from "react";
import InputText from "components/ui/InputText";
import styled from "styled-components";
import Button from "components/ui/Button";
import { ButtonType, ButtonIcon, ButtonColor } from "components/ComponentsType";
import { IconBtn, Position, Wrapper } from "styles/components";

export enum SearchType {
  Round = "round",
  Squircle = "squircle",
}
const IconWrapper = styled.div`
  position: absolute;
  top: -2px;
  right: 0;
`;
const Search = styled.form<{
  shape?: string;
  small?: boolean;
}>`
  position: relative;
  width: 100%;
  height: ${props => (props.small ? "24px" : "auto")};
  padding: 0px 8px;
  font-size: ${props => (props.small ? "10px" : "inherit")};
  border-top: 2px solid var(--border-primary);
  border-bottom: 1px solid var(--border-primary);
  border-left: 1px solid var(--border-primary);
  border-right: 1px solid var(--border-primary);
  background: var(--primary);
  border-radius: ${props => {
    switch (props.shape) {
      case SearchType.Round:
        return `100px`;
      case SearchType.Squircle:
        return `3px`;
      default:
        return `3px`;
    }
  }};
`;

interface SearchInputProps {
  shape?: SearchType;
  placeholder?: string;
  onSubmit: (inputTextValue?: string, searchKind?: string) => void;
  searchKind: string;
  small?: boolean;
}
const SearchInput = ({
  placeholder,
  searchKind,
  shape,
  onSubmit,
  small,
}: SearchInputProps): JSX.Element => {
  const searchTextRef = useRef("");
  const runSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    onSubmit(searchTextRef.current, searchKind);
    e.preventDefault();
  };

  const onValueChange = (value: string) => {
    console.log("onValueChange", value);
    searchTextRef.current = value;
  };

  return (
    <Search small={small} shape={shape} onSubmit={runSearch}>
      {/* <Position> */}
      <Wrapper>
        <InputText
          id="search"
          type="search"
          placeholder={placeholder}
          change={onValueChange}
          small={small}
        />
        <IconWrapper>
          <IconBtn mr="15px" small={small}>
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
