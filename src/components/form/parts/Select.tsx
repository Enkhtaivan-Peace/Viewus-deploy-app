import React, { useState, useCallback } from "react";
import { UiSelectBox } from "components/ui/SelectBox";
import { SelectWrapper, SelectBox } from "styles/components";
import styled from "styled-components";

const SelectBoxWrapper = styled.div`
  position: relative;
`;
const Arrow = styled.div`
  position: absolute;
  top: 50%;
  right: 10px;
  font-size: 12px;
  transform: translateY(-40%);
  cursor: pointer;
  z-index: 0;
`;

interface SelectProps {
  register: any;
  selectOption: Array<any>;
}
function Select({ register, selectOption }: SelectProps): JSX.Element {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  console.log("from select:", selectOption);
  const renderChevron = useCallback(
    (isExpanded: boolean): JSX.Element => {
      return isExpanded ? <Arrow>&#9650;</Arrow> : <Arrow>&#9660;</Arrow>;
    },
    [isExpanded]
  );
  return (
    <SelectBoxWrapper>
      <SelectBox
        name="cars"
        id="cars"
        onClick={() => setIsExpanded(prevState => !prevState)}
      >
        {selectOption?.length > 0 &&
          selectOption.map((option, idx) => (
            <option key={idx} value={option}>
              {option}
            </option>
          ))}
      </SelectBox>
      {renderChevron(isExpanded)}
    </SelectBoxWrapper>
  );
}
// example
// function Select() {
//   return (
//     <SelectWrapper>
//       <UiSelectBox
//         placeholder="utgaa songo!"
//         init="chk_box"
//         data={[1, 2, 3, 4]}
//         id="selectBox ID"
//       />
//     </SelectWrapper>
//   );
// }

export default Select;
