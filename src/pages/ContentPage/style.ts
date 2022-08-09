import styled from "styled-components";

export const HeaderBox = styled.div`
  margin: 0 0 3px;
`;
export const HeaderTitleBox = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 11px;
`;
export const Divider = styled.div`
  width: 100%;
  height: 1px;
  margin: 7px 0 9px;
  background-color: #e0e0e0;
`;
export const HeaderTitle = styled.span`
  font-family: Inter;
  font-size: 12px;
  font-weight: bold;
  font-stretch: normal;
  font-style: normal;
  line-height: normal;
  letter-spacing: normal;
  text-align: left;
  color: #000;
`;
export const HeaderInput = styled.input`
  width: 100%;
  border-radius: 2px;
  border: solid 1px #ccc;
  padding: 5px 7px;
  margin-bottom: 11px;
`;
export const HeaderThreeButton = styled.div`
  display: flex;
  gap: 4px;
`;

export const PpNameTitle = styled.div`
  margin: 18px 0 23px 0;
  font-size: 16px;
`;
export const DividerPpName = styled.div`
  width: 100%;
  height: 2px;
  margin: 9px 1px 10px 0;
  transform: rotate(-359.92deg);
  background-color: #f5f5f5;
`;
export const BestContentBox = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 12px 10px 9px;
`;
export const BestContentTitle = styled.div`
  font-size: 12px;
  font-weight: 600;
  font-stretch: normal;
  font-style: normal;
  line-height: normal;
  letter-spacing: normal;
  text-align: left;
  color: #727272;
`;
export const SearchContainer = styled.div`
  display: flex;
  position: relative;
  justify-content: right;
`;
export const SearchButton = styled.div`
  position: absolute;
  margin-right: 7px;
  margin-top: 1px;
  button {
    width: 15px;
    height: 15px;
    padding: 0;
    margin: 0;
    border: 0;
    background-color: #fff;
  }
`;
