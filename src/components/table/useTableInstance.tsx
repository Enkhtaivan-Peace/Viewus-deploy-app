import React from "react";
import { useTable, Column } from "react-table";
import { useNavigate } from "react-router-dom";
import { data } from "pages/PpSaPage/dummyData";
import Button from "components/ui/Button";
import { ButtonType, ButtonSize, ButtonColor } from "components/ComponentsType";
import { Position } from "styles/components";

const useTableInstance = () => {
  const navigate = useNavigate();
  const tableData = React.useMemo(() => {
    return data;
  }, []);

  const columns: Column<object>[] = React.useMemo(
    () => [
      {
        Header: "번호",
        accessor: "id", // accessor is the "key" in the data
      },
      {
        Header: "이름",
        accessor: "name", // accessor is the "key" in the data
      },
      {
        Header: "도메인",
        accessor: "domain",
      },
      {
        Header: "등록일",
        accessor: "regDate",
      },
      {
        Header: "콘텐츠 크롤링",
        accessor: "content",
      },
      {
        Header: "관리",
        // accessor: "id",
        disableSortBy: true,
        Cell: props => {
          const dataId = +props.cell.row.id + 1;
          return (
            <Position yAxis="space-evenly">
              <Button
                kinds={ButtonType.NORMAL}
                btnSize={ButtonSize.CUSTCARD}
                color={ButtonColor.WHITE}
                thin={false}
                ellipsis={true}
                text="삭제"
                onClick={() => console.log("delete")}
              />
              <Button
                kinds={ButtonType.BORDER}
                btnSize={ButtonSize.CUSTCARD_1}
                color={ButtonColor.CUSTOMER}
                thin={true}
                ellipsis={false}
                text="등록하기"
                onClick={() => navigate(`/pp/${dataId}/edit`)}
              />
            </Position>
          );
        },
      },
    ],
    []
  );
  const { getTableProps, getTableBodyProps, headerGroups, prepareRow, rows } =
    useTable({ columns, data: tableData });
  return { getTableProps, getTableBodyProps, headerGroups, prepareRow, rows };
};

export default useTableInstance;
