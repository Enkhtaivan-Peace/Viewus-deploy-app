export const selectOption = [
  { label: "10분", value: 10 },
  { label: "20분", value: 20 },
  { label: "30분", value: 30 },
  { label: "1시간", value: 60 },
  { label: "2시간", value: 120 },
  { label: "3시간", value: 180 },
];
export const formFields = [
  {
    inputType: "text",
    name: "name",
    label: "PP사 이름",
    required: true,
    descText: "한글, 영문 대소문자만 사용 가능합니다.",
  },
  {
    inputType: "text",
    name: "domain",
    label: "도메인 주소",
    required: true,
    descText: "글자(a-z), 숫자(0-9) 및 마침표(.)만 입력할 수 있습니다.",
  },
  {
    inputType: "select",
    name: "scrap_time",
    selectOption,
    displayId: "label",
    valueId: "value",
    label: "콘텐츠 크롤링",
    required: true,
  },
];
