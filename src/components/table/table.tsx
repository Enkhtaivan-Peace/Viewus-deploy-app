import React, { useEffect } from "react";
import Tablebody from "./tablebody";
import Tablehead from "./tablehead";
import useTableInstance from "./useTableInstance";
import { Position, TableContainer, Wrapper } from "styles/components";
import { DirectionType } from "components/ComponentsType";
import LoadMoreButton from "components/ui/LoadMoreButton";
import { usePageContext } from "pages/pageCtx/PageContext";
import usePPsa from "pages/PpSaPage/store/ppsaHook";
function Table(): JSX.Element {
  const { getTableProps, getTableBodyProps, headerGroups, prepareRow, rows } =
    useTableInstance();
  const { fetchPPsa } = usePPsa();
  const { page, length, shouldUpdate } = usePageContext();
  useEffect(() => {
    let url = `page${page}&length=${length}`;
    fetchPPsa(url);
  }, [page, length, shouldUpdate]);
  return (
    <div>
      <TableContainer direction={DirectionType.ROW}>
        <table {...getTableProps}>
          <Tablehead headerGroups={headerGroups} />
          <Tablebody
            getTableBodyProps={getTableBodyProps}
            prepareRow={prepareRow}
            rows={rows}
          />
        </table>
      </TableContainer>
      <Wrapper padding="17px">
        <Position widthFull xAxis="center">
          {rows.length >= length && (
            <LoadMoreButton text="더보기" perFetch={10} />
          )}
        </Position>
      </Wrapper>
    </div>
  );
}

export default Table;
