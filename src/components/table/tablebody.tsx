import React, { FC } from "react";
import TableRow from "./tableRow";

interface TableBodyProps {
  getTableBodyProps: any;
  prepareRow: any;
  rows: any;
}
const Tablebody: FC<TableBodyProps> = ({
  getTableBodyProps,
  prepareRow,
  rows,
}): JSX.Element => {
  return (
    <tbody {...getTableBodyProps()}>
      {rows.map((row: any, rowId: number) => {
        prepareRow(row);
        return <TableRow key={"row" + rowId} row={row} />;
      })}
    </tbody>
  );
};

export default Tablebody;
