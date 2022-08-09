import React from "react";
interface TableRowProps {
  row: any;
}
function TableRow({ row }: TableRowProps): JSX.Element {
  console.log("tableRow", row);
  return (
    <tr {...row.getRowProps()}>
      {row.cells.map((cell: any, cellId: number) => {
        return (
          <td key={"row " + cellId} {...cell.getCellProps()}>
            {cell.render("Cell")}
          </td>
        );
      })}
    </tr>
  );
}

export default TableRow;
