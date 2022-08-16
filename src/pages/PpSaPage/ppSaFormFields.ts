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
    selectOption: ["10분", "20분", "30분", "1시간", "2시간", "3시간"],
    label: "콘텐츠 크롤링",
    required: true,
  },
];
