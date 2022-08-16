import styled, { css } from "styled-components";
import { Link } from "react-router-dom";
import {
  TitleSize,
  TextSize,
  FontWeight,
  FontFamily,
  TextAlign,
  FlexWrap,
  FlexAlighItem,
  FlexJustifyContent,
  Padding,
} from "styles/styleds";
import { DirectionType } from "components/ComponentsType";

/**
 * 컴포넌트 단위(width html tag) 스타일 정의 파일
 */

/**
 * h3외의 태그로 만들어야 할 경우 component as="태그명" 사용
 * 다른 컴포넌트도 태그가 바뀔경우 마찬가지 사용
 */
export const Title = styled.h3<{
  inline?: boolean;
  mgBottom?: number;
  mgTop?: number;
  size?: string;
  weight?: string;
  align?: string;
}>`
  ${TitleSize};
  ${FontWeight};
  ${TextAlign}
  width: ${props => props.inline && "200px"};
  margin-bottom: ${props =>
    props.mgBottom === undefined
      ? 0
      : props.mgBottom === 0
      ? 0
      : props.mgBottom}px;
  font-family: ${props => props.theme.fontFamily.title};
  letter-spacing: 0.2px;
`;

export const Text = styled.p<{
  size?: string;
  font?: string;
  weight?: string;
  align?: string;
  color?: string;
  mgBottom?: number;
  mgTop?: number;
  mgRight?: number;
  mgLeft?: number;
}>`
  ${FontFamily};
  ${TextSize};
  ${TextAlign}
  font-family: ${props => props.theme.fontFamily.title};
  color: ${props => {
    switch (props.color) {
      case "positive":
        return `var(--positive)`;
      case "error":
        return `var(--negative)`;
      case "success":
        return `var(--success)`;
      case "disabled":
        return `var(--font-disabled)`;
      case "description":
        return `var(--font-grey)`;
      default:
        return `${props.color ? props.color : "var(--font-primary)"};`;
    }
  }};
  margin-bottom: ${props =>
    props.mgBottom === undefined
      ? 0
      : props.mgBottom === 0
      ? 0
      : props.mgBottom}px;
  margin-top: ${props =>
    props.mgTop === undefined ? 0 : props.mgTop === 0 ? 0 : props.mgTop}px;
  margin-right: ${props =>
    props.mgRight === undefined
      ? 0
      : props.mgRight === 0
      ? 0
      : props.mgRight}px;
  margin-left: ${props =>
    props.mgLeft === undefined ? 0 : props.mgTop === 0 ? 0 : props.mgLeft}px;
`;

/**
 * input, select 등의 요소가 연속으로 배치될때 사용
 * 바로 아래 자식 요소들을 정렬시킴
 * Row(가로 방향으로 자식 엘리먼트 배치), Col(세로방향으로 배치) <InputGroup.Row></InputGroup.Row>
 */
interface IElementGroup {
  flexAlign?: "start" | "center" | "end" | "strech";
  flexWrap?: boolean;
  flexContent?: "start" | "center" | "end" | "between" | "around";
}

export const ElementGroup = {
  Row: styled.div<IElementGroup>`
    ${FlexWrap};
    ${FlexAlighItem};
    ${FlexJustifyContent};

    display: flex;
    flex-direction: row;

    & > * {
      margin: 3px 6px 3px 0;
    }

    & > label {
      margin-right: 10px;
    }

    & > *:last-child {
      margin-right: 0;
    }
  `,
  Col: styled.div<IElementGroup>`
    ${FlexWrap};
    ${FlexAlighItem};
    display: flex;
    flex-direction: column;

    & > * {
      margin-top: 6px;
    }

    & > *:first-child {
      margin-top: 0;
    }
  `,
};

/**
 * InputDate 여러개 쓸때 사용
 */
export const DateGroup = styled.div`
  display: flex;
  align-items: center;

  & > span {
    margin: 0 6px;
  }
`;

/**
 * table
 */

export const TableContainer = styled.div<{
  direction: DirectionType;
  over?: boolean;
  height?: number;
}>`
  border-bottom: 1px solid var(--border-dark);
  & table {
    table-layout: fixed;
    min-width: 100%;
    border-top: none;
    background-color: transparent;
    & thead {
      border-bottom: 1px solid var(--border-primary);
      & th {
        height: 50px;
      }
    }
    & tr {
      border-top: 1px solid var(--border-primary);
      &:first-child {
        border-top: 0;
      }
    }
    & th,
    & td {
      height: 67px;
      padding: 10px;
      vertical-align: middle;
      white-space: nowrap;
      text-align: center;
      &.space-normal {
        white-space: normal;
      }
    }
    & th {
      //background-color: var(--bg-table-head);
      font-weight: 500;
      font-size: 12px;

      word-break: keep-all;
      & em {
        margin-left: 2px;
        color: var(--negative);
      }
    }
    & td {
      color: var(--font-primary);
    }
  }
  ${props => (props.over ? "overflow: auto;" : "")}
  ${props => (props.height ? `max-height: ${props.height}px;` : "")}
  ${props => {
    switch (props.direction) {
      case DirectionType.ROW:
        return css`
          & th,
          & td {
            text-align: left;
          }
          & tbody table thead th {
            background-color: var(--bg-table-head);
          }
        `;
      case DirectionType.COLUMN:
        return css`
          & th,
          & td {
            padding: 15px 10px;
            height: 57px;
            font-size: 13px;
          }
          & th {
            border-left: 1px solid var(--border-primary);
            text-align: center;
          }
          & tr > th:first-child,
          & tr > td:first-child {
            border-left: 0;
          }
          & thead th {
            padding: 15px 10px;
          }
          & tbody th {
            border-left: 1px solid var(--border-primary);
            font-size: 14px;
            background-color: #fff;
            font-weight: 400;
          }
          & tbody table thead th {
            background-color: var(--bg-table-head);
          }
          & td {
            border-left: 1px solid var(--border-primary);
            text-align: center;
          }
        `;
    }
  }}
`;

export const ScrollTable = styled.div<{ height?: number }>`
  ${props => {
    if (props.height) {
      return css`
        display: block;
        max-height: ${props.height}px;
        overflow: auto;
        overscroll-behavior: contain;

        &::-webkit-scrollbar {
          display: none;
        }

        table {
          border-top: 0;
          thead {
            display: none;
          }
        }
      `;
    }
  }}
`;

/**
 *
 */

export const VerticalMiddle = styled.span`
  line-height: 32px;
  vertical-align: middle !important;
`;

export const Input = styled.input<{
  inputSize?: string;
  padding?: string;
  borderR?: number;
}>`
  ${props => {
    switch (props.type) {
      case "text":
      case "number":
      case "search":
      case "password":
      case "file":
      case "email":
      case "tel":
        return css`
          width: ${props.inputSize ? props.inputSize : "100%"};
          //height: 36px;
          padding: ${props.padding ? props.padding : "16px 10px"};
          border: 1px solid var(--border-primary);
          border-radius: ${props.borderR ? `${props.borderR}px` : "4px"};
          color: var(--font-primary);
          font-weight: 400;
          font-size: ${props => props.theme.fontSize.default};
          -webkit-box-sizing: border-box;
          box-sizing: border-box;

          &:focus {
            border-color: var(--border-focus);
          }

          &:-moz-read-only {
            border-color: var(--primary);
            background-color: var(--bg-form);
            color: var(--font-primary);
          }
          &:read-only,
          &:disabled,
          &.is-disabled {
            border-color: var(--border-hover);
            background-color: var(--bg-table-head);
            color: var(--font-disabled);
            cursor: not-allowed;
          }
        `;
      default:
        return ``;
    }
  }}
`;

export const ListWrapper = styled.section`
  position: relative;
  margin-top: 80px;
`;

export const SelectWrapper = styled.div`
  min-width: 120px;
  text-align: left;
`;

export const SelectBox = styled.select`
  width: 150px;
  font-weight: 400;
  font-size: 1rem;
  color: var(--font-primary);
  text-align: center;
  padding: 16px 10px;
  border-radius: 3px;
  cursor: pointer;
  z-index: 99;
  border: 1px solid var(--border-primary);
  & option {
  }
`;

export const ListTitleBox = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 15px;
`;

/**
 * button list group
 */
interface IButtonList extends IElementGroup {
  position?: "top" | "bottom";
  minWidth?: number;
}

const ButtonGroupCommon = css<IButtonList>`
  display: flex;
  ${FlexWrap};
  ${FlexAlighItem};
  ${FlexJustifyContent};
  margin-left: -3px;
  margin-right: -3px;

  ${props => {
    switch (props.position) {
      case "top":
        return css`
          margin-bottom: 27px;
        `;
      case "bottom":
        return css`
          margin-top: 27px;
        `;
    }
  }}

  button {
    min-width: ${props => (props.minWidth && props.minWidth) || 100}px;
  }
`;

export const ButtonGroup = {
  Row: styled.div<IButtonList>`
    ${ButtonGroupCommon}
    flex-direction: row;

    button {
      margin: 0 3px;
    }
  `,
  Col: styled.div<IButtonList>`
    ${ButtonGroupCommon}
    flex-direction: column;

    button {
      margin-top: 6px;

      &:first-child {
        margin-top: 0;
      }
    }
  `,
};

export const SearchCounting = styled.p`
  margin-bottom: 10px;
  text-align: right;
  letter-spacing: -0.3px;
  & span {
    color: #3e66fb;
  }
`;

export const CellLink = styled(Link)`
  display: inline-block;
  width: 160px;
  color: #064cff;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  transition: all 0.3s;

  &:hover {
    text-decoration: underline;
  }
`;

export const StaffCellLink = styled(Link)`
  display: inline-block;
  width: auto;
  color: #064cff;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  transition: all 0.3s;

  &:hover {
    text-decoration: underline;
  }
`;

export const Wrapper = styled.div<{
  column?: boolean;
  gap?: string;
  padding?: string;
  grid?: boolean;
  col?: number;
  bg?: string;
  borderB?: string;
}>`
  width: 100%;
  display: ${props => (props.grid ? "grid" : "flex")};
  flex-wrap: ${props => props.grid && "wrap"};
  flex-basis: ${props => props.grid && "auto"};
  flex-direction: ${props => (!props.grid && props.column ? "column" : "row")};
  grid-template-columns: ${props =>
    props.grid && `repeat(${props.col ? props.col : "3"}, 1fr)`};
  gap: ${props => (props.gap ? props.gap : "0px")};
  padding: ${props => (props.padding ? props.padding : "0")};
  background: ${props => (props.bg ? props.bg : "transparent")};
  border-bottom: ${props => (props.borderB ? props.borderB : "none")};

  @media (max-width: 1430px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const Position = styled.div<{
  xAxis?: string;
  yAxis?: string;
  width?: string;
  gap?: string;
  margin?: string;
}>`
  display: flex;
  justify-content: ${props => (props.yAxis ? props.yAxis : "center")};
  align-items: ${props => (props.xAxis ? props.xAxis : "center")};
  width: ${props => (props.width ? props.width : "auto")};
  gap: ${props => (props.gap ? props.gap : "0px")};
  margin: ${props => (props.margin ? props.margin : "0")};
`;

export const Item = styled.div<{
  padding?: string;
  customPad?: string;
  margin?: string;
  width?: string;
  bg?: string;
  border?: string;
  borderRadius?: string;
}>`
  ${Padding};
  margin: ${props => (props.margin ? props.margin : "0")};
  width: ${props => (props.width ? props.width : "auto")};
  border-radius: ${props => (props.borderRadius ? props.borderRadius : "0")};
  border: ${props => (props.border ? props.border : "0")};
  background: ${props => (props.bg ? props.bg : "transparent")};
`;
