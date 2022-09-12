import React, {
  useCallback,
  useEffect,
  useRef,
  useMemo,
  useState,
} from "react";
import SearchInput, { SearchType } from "components/searchInput/SearchInput";
import { Position, Wrapper } from "styles/components";
import useContent from "../store/contentHook";
import ContentItem, {
  ContentType,
} from "../../../components/content/contentItem";
import Button from "../../../components/ui/Button";
import List from "../../../components/ui/List";
import SelectBox from "../../../components/ui/SelectBox";
import usePPsa from "../../PpSaPage/store/ppsaHook";
import PanelHeader from "../Panel2/PanelHeader";
import { IResPPsa, SearchKind } from "pages/PpSaPage/store/ppsaVo";
import { PpSlotBody1 } from "../style";
import {
  ButtonColor,
  ButtonShape,
  ButtonSize,
  ButtonType,
  ListType,
} from "../../../components/ComponentsType";

const ContentList = () => {
  const { searchContentList, selectedSlot, allContentList } = useContent();
  const searchTextRef = useRef<string>();
  const ppIDRef = useRef<any>();
  const { pplist, fetchPPsa } = usePPsa();
  const [allPPLength, setAllPPLength] = useState<number>(0);
  const searchContents = useCallback(async () => {
    let length = 20;
    if (ppIDRef.current === undefined) {
      const res = searchContentList(
        selectedSlot?.slot_id,
        searchTextRef.current,
        ppIDRef.current,
        20,
        0
      );
    } else {
      const res = await searchContentList(
        selectedSlot?.slot_id,
        searchTextRef.current,
        ppIDRef.current,
        length
      );
    }
  }, [selectedSlot]);
  const handleScroll = useCallback(() => {
    const elment = document.getElementsByClassName("inf-scroll");
    if (
      elment[0].clientHeight + (elment[0].scrollTop + 1) >
      elment[0].scrollHeight
    ) {
      setAllPPLength(prevVal => prevVal + 1);
    }
  }, []);
  useEffect(() => {
    const elment = document.getElementsByClassName("inf-scroll");
    if (ppIDRef.current === 0 || ppIDRef.current === undefined) {
      const res = searchContentList(
        selectedSlot?.slot_id,
        searchTextRef.current,
        ppIDRef.current,
        20,
        allPPLength
      );
    }
    elment[0].addEventListener("scroll", handleScroll);
  }, [allPPLength]);

  const filtredPplist = useMemo(() => {
    const data = {
      id: 0,
      name: "전체 콘텐츠 목록",
      binded_pp_count: 0,
      scrap_time: 30,
      domain: "",
      created_at: Date.now(),
      updated_at: Date.now(),
    };
    const newData = pplist.filter(pp => {
      let included = false;
      for (
        let a = 0;
        selectedSlot?.binded_pps && a < selectedSlot?.binded_pps?.length;
        a++
      ) {
        const pps = selectedSlot.binded_pps[a];
        if (pps?.pp_name === pp.name) {
          included = true;
          break;
        }
      }
      return included;
    });

    return [data, ...newData];
  }, [pplist, selectedSlot]);

  useEffect(() => {
    searchContents();
    fetchPPsa(`page=0&length=30`);
  }, [searchContents]);

  const onSearchText = (searchText?: string) => {
    searchTextRef.current = searchText;
    searchContents();
  };
  const onSelectPP = (e: any) => {
    ppIDRef.current = e.target.value;
    searchContents();
  };

  return (
    <PpSlotBody1 className="inf-scroll">
      <PanelHeader>
        <Wrapper margin="10px">
          <SelectBox
            listDropStyle
            dropStyle
            data={filtredPplist || []}
            isClear={false}
            valueId={"id"}
            displayId={"name"}
            selectType={"id"}
            // placeholder={"전체 콘텐츠 목록"}
            onChange={onSelectPP}
          />
        </Wrapper>
      </PanelHeader>
      <Wrapper>
        <Position widthFull yAxis="space-between">
          <SearchInput
            searchKind={SearchKind.NORMAL}
            placeholder={"콘텐츠 검색"}
            shape={SearchType.Round}
            onSubmit={onSearchText}
            styleType={ListType.SWITCHED}
          />
          <Button
            kinds={ButtonType.NORMAL}
            btnSize={ButtonSize.CONTENT}
            btnShape={ButtonShape.Round}
            color={ButtonColor.SUCCESS}
            text="동기화"
            onClick={searchContents}
          />
        </Position>
      </Wrapper>
      <Wrapper column padding="10px 0 20px">
        {allContentList && allContentList?.length > 0 ? (
          allContentList?.map((item, idx: number) => {
            return (
              <ContentItem
                key={"content" + idx}
                index={idx + 1}
                state={ContentType.Share}
                {...item}
              />
            );
          })
        ) : (
          <List />
        )}
      </Wrapper>
    </PpSlotBody1>
  );
};

export default ContentList;
