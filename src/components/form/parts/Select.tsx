import { UiSelectBox } from "components/ui/SelectBox";
import React from "react";
import { SelectWrapper } from "styles/components";
function Select() {
  return (
    <SelectWrapper>
      <UiSelectBox
        placeholder="utgaa songo!"
        init="chk_box"
        data={[1, 2, 3, 4]}
        id="selectBox ID"
      />
    </SelectWrapper>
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
