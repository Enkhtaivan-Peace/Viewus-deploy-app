import React, { useMemo } from "react";
import Tablebody from "./tablebody";
import Tablehead from "./tablehead";
import useTableInstance from "./useTableInstance";
import { Position, TableContainer, Text, Wrapper } from "styles/components";
import { DirectionType } from "components/ComponentsType";

function Table(): JSX.Element {
  const { getTableProps, getTableBodyProps, headerGroups, prepareRow, rows } =
    useTableInstance();
  return (
    <TableContainer direction={DirectionType.ROW}>
      <table {...getTableProps}>
        <Tablehead headerGroups={headerGroups} />
        <Tablebody
          getTableBodyProps={getTableBodyProps}
          prepareRow={prepareRow}
          rows={rows}
        />
      </table>
      <Wrapper padding="17px">
        <Position>
          <Text size="xl" weight="bold" color="#b4b4b4">
            더보기
          </Text>
        </Position>
      </Wrapper>
    </TableContainer>
  );
}

export default Table;
