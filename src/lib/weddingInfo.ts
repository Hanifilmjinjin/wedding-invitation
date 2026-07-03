// ─────────────────────────────────────────────────────────
// 청첩장에 들어가는 모든 정보를 이 파일에서 한 번에 관리합니다.
// 값을 바꾸면 사이트 전체에 자동으로 반영됩니다.
// ─────────────────────────────────────────────────────────

export const groom = {
  name: "유진",
  fullLabel: "신랑 유진",
  // 부모님 성함을 넣고 싶다면 아래 주석을 해제하고 채워주세요.
  // parents: "OOO · OOO의 아들",
};

export const bride = {
  name: "남하은",
  fullLabel: "신부 남하은",
  // parents: "OOO · OOO의 딸",
};

// 결혼식 날짜/시간 (연, 월, 일, 시, 분)
export const weddingDate = {
  year: 2026,
  month: 11, // 1~12
  day: 7,
  hour: 11,
  minute: 0,
  weekdayLabel: "토요일", // 화면에 표시될 요일 텍스트
};

export const venue = {
  name: "아벤티움",
  hallDetail: "3층 그랜드홀", // 홀 이름 등 세부 정보 — 필요시 수정
  address: "서울 중구 청파로 464 3층",
  roadAddress: "서울 중구 청파로 464 3층",
};

// 초대 문구 (InvitationSection)
export const invitationMessage = {
  title: "결혼합니다",
  paragraphs: [
    "서로 다른 두 사람이 만나",
    "하나의 이야기를 만들어가려 합니다.",
    "",
    "지나온 시간보다 더 많은 날들을",
    "함께 걸어가겠습니다.",
    "",
    "저희 두 사람의 새로운 시작에",
    "귀한 걸음 하시어 축복해 주시면",
    "더없이 감사하겠습니다.",
  ],
};

// 계좌 정보
export const accounts = {
  groomSide: [
    { role: "신랑", holder: "유진", bank: "국민은행", number: "000000-00-000000" },
    // 필요시 부모님 계좌 등 추가
    // { role: "신랑 아버지", holder: "OOO", bank: "OO은행", number: "000-000-000000" },
  ],
  brideSide: [
    { role: "신부", holder: "남하은", bank: "신한은행", number: "000-000-000000" },
  ],
};

// 오시는 길
export const directions = {
  bus: "간선버스 100, 150, 260 / 지선버스 421 - '청파로3가' 정류장 하차 후 도보 3분",
  subway: "4호선 숙대입구역 2번 출구에서 도보 5분 / 1호선 서울역 4번 출구에서 도보 12분",
  car: "아벤티움 지하주차장 이용 가능 (2시간 무료 발렛 지원) · 내비게이션에 '아벤티움' 또는 '서울 중구 청파로 464' 검색",
  mapUrl: "https://map.kakao.com/link/search/서울 중구 청파로 464",
  naverMapUrl: "https://map.naver.com/p/search/서울 중구 청파로 464",
};

// Firebase / 방명록
export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? "",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? "",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? "",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ?? "",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? "",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID ?? "",
};

export const guestbookCollectionName = "guestbook";

// 갤러리 사진 개수 (현재 5장 적용됨 — 사진을 더 추가하면 이 숫자를 늘려주세요.
// public/gallery/6.jpg, 7.jpg ... 형식으로 이어서 추가하면 최대 30장까지 지원됩니다.)
export const galleryPhotoCount = 5;

// SNS(카카오톡) 공유 정보
export const shareInfo = {
  title: `${groom.name} ♥ ${bride.name} 결혼합니다`,
  description: `${weddingDate.year}년 ${weddingDate.month}월 ${weddingDate.day}일 ${weddingDate.weekdayLabel} 오전 11시 · ${venue.name}`,
  imagePath: "/kakao.jpg",
};
