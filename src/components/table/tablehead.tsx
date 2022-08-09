import React, { FC } from "react";

interface TableHeadProps {
  headerGroups: any;
}
const Tablehead: FC<TableHeadProps> = ({ headerGroups }): JSX.Element => {
  return (
    <thead>
      {headerGroups.map((headerGroup: any, idx: number) => (
        <tr key={"tr-" + idx} {...headerGroup.getHeaderGroupProps}>
          {headerGroup.headers.map((column: any, colId: number) => (
            <th key={"th " + colId} {...column.getHeaderProps()}>
              {column.render("Header")}
            </th>
          ))}
        </tr>
      ))}
    </thead>
  );
};

export default Tablehead;
