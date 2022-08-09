import styled from "styled-components";
import { Input } from "./components";

export const AdminContent = styled.div`
  width: 100%;
  height: 100%;
`;
export const AdContent = styled.div`
  display: grid;
  justify-content: center;
  align-items: center;
  align-content: center;
  width: 100%;
  height: 100%;
`;
export const Add = styled.span`
  font-family: "Inter";
  font-style: normal;
  font-weight: 700;
  font-size: 150px;
  line-height: 182px;
  color: #000000;
  margin-left: 8.4px;
`;
export const ImgAD = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 6.18rem;
`;
export const InputTextRow = styled.p`
  display: grid;
  position: relative;
  //   padding-bottom: 9px;
  align-items: center;
  justify-content: center;
  & label {
    font-family: Inter;
    font-size: 14px;
    font-weight: bold;
    font-stretch: normal;
    font-style: normal;
    line-height: normal;
    letter-spacing: normal;
    color: #7e7e7e;
    // margin-right: 13px;
    position: absolute;
    margin-left: -88px;
    width: 25%;
    // transform: translateX(-50%);
    text-align: right;
  }
`;
export const AdError = styled.p`
  font-family: Inter;
  font-size: 14px;
  font-weight: 300;
  font-stretch: normal;
  font-style: normal;
  line-height: normal;
  color: #cd1133;
  position: absolute;
  margin-top: 47px;
  margin-left: 212px;
`;
export const InputTextLine = styled(Input)`
  & {
    width: 300px;
    height: 50px;
    border-radius: 2px;
    border: solid 1px #dfdfdf;
    background-color: #fff;
    margin-top: 9px;
    padding: 16px 12px;
  }
`;
export const PageTitleWrapper = styled.div`
  width: 100%;
  margin-top: 0px;
  padding: 40px 51px 20px 45px;
  border-bottom: 1px solid #e0e0e0;
  display: "flex";
  justify-content: "space-between";
  margin-bottom: 40px;
`;
export const AdTitle = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
export const Ad = styled.span`
  font-family: Inter;
  font-size: 18px;
  font-weight: bold;
  font-stretch: normal;
  font-style: normal;
  line-height: normal;
  letter-spacing: normal;
  text-align: left;
`;
export const ItemIndex = styled.div`
  width: 10%;
  height: 50px;
  margin: 0 0 1px;
  display: flex;
  justify-content: center;
  align-items: center;
`;
export const TableItemName = styled.div`
  width: 20%;
  height: 50px;
  flex-grow: 0;
  margin: 0 0 1px;
  background-color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
`;
export const TableItemDomain = styled.div`
  width: 20%;
  height: 50px;
  flex-grow: 0;
  margin: 0 0 1px;
  background-color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
`;
export const TableItemRegisterDate = styled.div`
  width: 15%;
  height: 50px;
  flex-grow: 0;
  margin: 0 0 1px;
  background-color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
`;
export const TableItemContent = styled.div`
  width: 15%;
  height: 50px;
  flex-grow: 0;
  margin: 0 0 1px;
  background-color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
`;
export const TableItemManage = styled.div`
  width: 20%;
  height: 50px;
  flex-grow: 0;
  margin: 1px 0 0;
  background-color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 90px;
`;
export const ContainerDiv = styled.div`
  display: flex;
  margin: 0;
`;
export const BorderDiv = styled.div`
  width: 100%;
  height: 1px;
  background-color: #e0e0e0;
  margin: 10px 0;
`;
export const EmptyTable = styled.div`
  width: 100%;
  height: 80vh;
  display: flex;
  justify-content: center;
  align-items: center;
`;
export const CustomerBox = styled.div`
  // background-color: grey;
  margin-top: 20px;
  padding: 25px 22px 25px 35px;
  border-radius: 5px;
  border: solid 1px #e0e0e0;
`;

export const CustomerName = styled.div`
  font-family: Inter;
  font-size: 14px;
  font-weight: 500;
  font-stretch: normal;
  font-style: normal;
  line-height: normal;
  letter-spacing: normal;
  text-align: left;
  color: #363636;
`;
export const CustomerEmail = styled.div`
  // font-weight: bold;
  margin: 15px 0px;
  font-family: Inter;
  font-size: 14px;
  font-weight: 500;
  font-stretch: normal;
  font-style: normal;
  line-height: normal;
  letter-spacing: normal;
  text-align: left;
  color: #363636;
`;
export const CustomerDate = styled.div`
  // font-weight: bold;
  font-family: Inter;
  font-size: 14px;
  font-weight: 500;
  font-stretch: normal;
  font-style: normal;
  line-height: normal;
  letter-spacing: normal;
  text-align: left;
  color: #363636;
`;
export const DateText = styled.span`
  font-weight: normal;
  margin-right: 3px;
`;

export const CustomerButtonWrapper = styled.div`
  display: flex;
  justify-content: right;
  align-items: center;
  height: 100%;
`;

export const PerButton = styled.div`
  margin-right: 17px;
  &:last-child {
    margin-right: 0;
  }
`;
export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 200px;
  //   height: 100vh;
  margin: 5px 5px 0 0;
  background-color: #fff;
`;

export const SidebarSubWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  // margin-top: 21px;
  &:first-child {
    border-bottom: 1px solid #e0e0e0;
  }
`;

export const Title = styled.div`
  font-family: Inter;
  font-size: 15px;
  font-weight: bold;
  font-stretch: normal;
  font-style: normal;
  line-height: normal;
  letter-spacing: normal;
  text-align: center;
  color: #000;
  margin-top: 21px;
`;

export const AdminName = styled.div`
  margin: 8px 49px 21px 49px;
  font-family: Inter;
  font-size: 11px;
  font-weight: 300;
  font-stretch: normal;
  font-style: normal;
  line-height: normal;
  letter-spacing: normal;
  text-align: center;
  color: #000;
`;

//Tsen styles

export const ListBox = styled.div`
  display: flex;
  height: 31px;
`;
export const ListIndex = styled.div`
  width: 10%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 12px;
`;
export const ListTextAndSwitch = styled.div`
  width: 88%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: #363636;
`;
export const Divider = styled.div`
  width: 100%;
  height: 1px;
  background-color: #f5f5f5;
  margin: 5px 0 4px 0;
`;
export const ContainerBox = styled.div`
  height: 56px;
  display: flex;
  width: 100%;
  border-bottom: 1px solid #e0e0e0;
`;
export const ListIndexBox = styled.div`
  width: 7%;
  height: 40px;
  flex-grow: 0;
  padding: 12px 15px 13px 16px;
  margin: 8px 0px;
  margin-right: 15px;
`;
export const ListImage = styled.div`
  width: 15%;
  height: 40px;
  flex-grow: 0;
  padding: 15px 27px;
  border-radius: 1px;
  border: solid 1px #ccc;
  background-color: #fff;
  margin: 8px 0px;
`;
export const ListContent = styled.div`
  width: 78%;
  height: 40px;
  flex-grow: 0;
  padding: 5px 6px 5px 10px;
  border-radius: 1px;
  margin: 8px 0px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
`;
export const ListText = styled.span`
  font-size: 8px;
  font-weight: 500;
  font-stretch: normal;
  font-style: normal;
  line-height: normal;
  color: #363636;
  margin-bottom: 10px;
`;
export const NextText = styled.span`
  font-size: 8px;
  font-weight: 500;
  font-stretch: normal;
  font-style: normal;
  line-height: normal;
  letter-spacing: normal;
  text-align: left;
  color: #363636;
  margin-top: 3px;
`;
export const PcIcon = styled.div`
  width: 14px;
  height: 14px;
  background-image: url("/images/icon/icon_pc.svg");
  margin-right: 5px;
`;
export const DivBox = styled.div`
  display: flex;
`;
export const DivBoxes = styled.div`
  height: 41px;
  display: flex;
  margin: 5px 0;
  border-bottom: 1px solid #e0e0e0;
  font-family: Inter;
  font-size: 12px;
  font-weight: 500;
  font-stretch: normal;
  font-style: normal;
  line-height: normal;
  letter-spacing: normal;
  text-align: right;
  color: #363636;
`;
export const ItemIndexBox = styled.div`
  height: 31px;
  width: 10%;
  padding: 8px 26px 8px 25px;
  display: flex;
  justify-content: center;
  align-items: center;
`;
export const PpName = styled.div`
  height: 31px;
  width: 75%;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
export const PpContentWatch = styled.div`
  height: 31px;
  width: 10%;
  display: flex;
  justify-content: center;
  align-items: center;
`;
export const PcIcons = styled.div`
  width: 14px;
  height: 14px;
  background-image: url("/images/icon/icon_pc.svg");
  margin-right: 18px;
`;
