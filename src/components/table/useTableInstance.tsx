import React, { useState } from "react";
import { useTable, Column } from "react-table";
import { useNavigate } from "react-router-dom";
import { data } from "pages/PpSaPage/dummyData";
import Button from "components/ui/Button";
import { ButtonType, ButtonSize, ButtonColor } from "components/ComponentsType";
import { Position, Text } from "styles/components";
import { useSelector } from "react-redux";
import { State } from "store";
import { useDeletePopup } from "components/popup/popupHook";
import usePPsa from "pages/PpSaPage/store/ppsaHook";
import {
  ButtonState,
  PopupCallBackParam,
} from "commons/popup/store/absPopupVo";
const useTableInstance = () => {
  const { openDeletePopup } = useDeletePopup();
  const { deletePPsa } = usePPsa();
  const navigate = useNavigate();
  const { pplist } = useSelector((state: State) => state.ppsaReducer);
  const handleDelete = (id: number, name: string) => {
    const runDelete = async (state: PopupCallBackParam) => {
      if (state === ButtonState.OK) {
        const resCode = await deletePPsa(id);
        if (resCode === 200) {
          console.log(resCode);
        }
      }
    };
    openDeletePopup("삭제 하시겠습니까?", name, runDelete);
  };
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
        accessor: "created_at",
        Cell: row => <Text align="center">{row.cell.value.slice(0, 10)}</Text>,
      },
      {
        Header: "콘텐츠 크롤링",
        accessor: "scrap_time",
        Cell: row => (
          <Text align="center">
            {row.cell.value > 9
              ? row.cell.value + `분`
              : row.cell.value + `시간`}
          </Text>
        ),
      },
      {
        Header: "관리",
        // accessor: "id",
        disableSortBy: true,
        Cell: row => {
          return (
            <Position yAxis="space-evenly">
              <Button
                disabled
                kinds={ButtonType.NORMAL}
                btnSize={ButtonSize.CUSTCARD}
                color={ButtonColor.WHITE}
                thin={false}
                ellipsis={true}
                text="삭제"
                onClick={() =>
                  handleDelete(row.row.values.id, row.row.values.name)
                }
              />
              <Button
                kinds={ButtonType.BORDER}
                btnSize={ButtonSize.CUSTCARD_1}
                color={ButtonColor.CUSTOMER}
                thin={true}
                ellipsis={false}
                text="수정"
                onClick={() =>
                  navigate(`/pp/${row.row.values.id}/edit`, {
                    state: {
                      id: row.row.values.id,
                      name: row.row.values.name,
                      domain: row.row.values.domain,
                      scrap_time: row.row.values.scrap_time,
                    },
                  })
                }
              />
            </Position>
          );
        },
      },
    ],
    []
  );
  const { getTableProps, getTableBodyProps, headerGroups, prepareRow, rows } =
    useTable({ columns, data: pplist || [] });

  return { getTableProps, getTableBodyProps, headerGroups, prepareRow, rows };
};

export default useTableInstance;
