# 유진 ♥ 남하은 모바일 청첩장

Next.js 14 (App Router) + TypeScript + Tailwind CSS + Firebase Firestore로 만든
모바일 웨딩 청첩장입니다. Vercel 배포를 기준으로 구성되어 있습니다.

## 1. 로컬 실행

```bash
npm install
cp .env.local.example .env.local   # 값 채워넣기 (아래 3번 참고)
npm run dev
```

`http://localhost:3000` 에서 확인합니다. (모바일 화면 기준 480px 폭으로 디자인되어 있으니,
브라우저 개발자도구의 모바일 프리뷰로 확인하는 것을 권장합니다.)

## 2. 이미지 · 음원 채워넣기

`public/ASSETS_README.md` 파일에 필요한 파일 목록과 경로가 정리되어 있습니다.
아래 파일들을 실제 파일로 교체해 주세요.

- `public/main-photo.jpg`, `public/groom.jpg`, `public/bride.jpg`
- `public/invitation.png`
- `public/gallery/1.jpg` ~ `public/gallery/30.jpg`
- `public/bgm.mp3`
- `public/kakao.jpg` (카카오톡 공유 썸네일)

## 3. Firebase 설정 (방명록)

1. [Firebase 콘솔](https://console.firebase.google.com)에서 새 프로젝트를 생성합니다.
2. Firestore Database를 생성합니다 (프로덕션 모드 권장).
3. 프로젝트 설정 > 일반 > "내 앱"에서 웹 앱을 추가하고 발급되는 설정값을
   `.env.local`에 채워 넣습니다.

   ```
   NEXT_PUBLIC_FIREBASE_API_KEY=
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
   NEXT_PUBLIC_FIREBASE_APP_ID=
   ```

4. Firestore 규칙 탭에 `firestore.rules` 파일 내용을 붙여넣고 게시합니다.
5. `guestbook` 컬렉션은 최초 방명록 작성 시 자동으로 생성됩니다 (별도 생성 불필요).

방명록 데이터 구조:

```
guestbook/{자동 문서 ID}
  - name: string
  - password: string   (SHA-256 해시값, 평문 저장 아님)
  - message: string
  - createdAt: Timestamp
```

## 4. 청첩장 내용 수정

`src/lib/weddingInfo.ts` 파일 하나에서 아래 항목을 전부 관리합니다.

- 신랑/신부 이름
- 결혼식 날짜/시간
- 예식장 이름 및 주소
- 초대 문구
- 계좌 정보 (신랑측/신부측)
- 오시는 길 안내 문구 및 지도 링크
- 카카오톡 공유 제목/설명
- 식전 영상 제목/설명

값을 수정하면 사이트 전체(D-Day 계산 포함)에 자동으로 반영됩니다.

## 4-1. 참석여부(RSVP) 응답 확인하기

방명록과 달리 RSVP 응답은 하객에게 공개되지 않고 신랑신부만 볼 수 있도록 되어 있습니다.

1. [Firebase 콘솔](https://console.firebase.google.com) → 프로젝트 → Firestore 데이터베이스 → **데이터** 탭
2. `rsvp` 컬렉션을 클릭하면 응답이 쌓인 문서 목록이 보입니다.
3. 문서를 클릭하면 이름/구분(신랑측·신부측)/참석여부/인원수/식사여부/메시지를 확인할 수 있습니다.
4. 응답이 많아지면 오른쪽 위 메뉴에서 내보내기(Export) 기능으로 백업할 수 있습니다.

## 4-2. 식전 영상 넣기

기본값은 **유튜브 영상 연결**로 되어 있습니다. `src/lib/weddingInfo.ts`의 `videoInfo`에서 관리합니다.

```ts
export const videoInfo = {
  type: "youtube",  // "youtube" 또는 "local"
  youtubeUrl: "https://www.youtube.com/watch?v=xxxxxxxxxxx",
  localSrc: "/wedding-video.mp4",
  poster: "/video-poster.jpg",
  title: "우리의 이야기",
  caption: "함께해온 시간을 짧은 영상에 담았습니다",
};
```

- **유튜브 영상으로 바꾸고 싶을 때**: `youtubeUrl`에 새 유튜브 링크만 붙여넣으면 됩니다 (watch, youtu.be, shorts 링크 모두 지원).
- **직접 촬영한 영상 파일로 바꾸고 싶을 때**: `type`을 `"local"`로 바꾸고 `public/wedding-video.mp4`(영상)와 `public/video-poster.jpg`(재생 전 썸네일)를 넣어주세요.

## 5. Vercel 배포

1. 이 프로젝트를 GitHub 저장소로 push 합니다.
2. [Vercel](https://vercel.com)에서 New Project > 해당 저장소를 import 합니다.
3. Framework Preset은 Next.js가 자동으로 인식됩니다.
4. Environment Variables에 `.env.local`에 넣었던 값들을 동일하게 등록합니다.
   - `NEXT_PUBLIC_SITE_URL`은 배포 후 발급되는 Vercel 도메인(또는 커스텀 도메인)으로
     설정 후 재배포하면 카카오톡 OG 이미지가 절대경로로 정확히 노출됩니다.
5. Deploy를 누르면 빌드 후 배포가 완료됩니다.

### 카카오톡 공유 미리보기 확인

배포 후 카카오톡 디버거([https://developers.kakao.com/tool/debugger/sharing](https://developers.kakao.com/tool/debugger/sharing))에
배포된 URL을 입력해 썸네일/제목/설명이 정상적으로 캐싱되는지 확인하세요.

## 6. 폴더 구조

```
src/
  app/
    layout.tsx        # 폰트, OG 메타데이터, 전역 Provider
    page.tsx           # 섹션 조합
    globals.css         # 그레인 오버레이, 기본 스타일
  components/
    IntroAnimation.tsx  # 진입 애니메이션 (리본 + 꽃잎)
    TitleCard.tsx
    CastingSection.tsx
    InvitationSection.tsx
    WhenWhereSection.tsx
    GallerySection.tsx  # 썸네일 그리드 + 라이트박스
    GuestBookSection.tsx # Firestore 연동 방명록
    DirectionsSection.tsx
    AccountSection.tsx
    BgmToggle.tsx        # 배경음악 자동재생 + 토글 버튼
    GrainOverlay.tsx
    FadeIn.tsx           # IntersectionObserver 스크롤 애니메이션
  context/
    ToastContext.tsx     # 복사 완료 등 토스트 알림
  hooks/
    useCountdown.ts       # D-Day 계산
  lib/
    weddingInfo.ts         # 모든 청첩장 콘텐츠 (여기만 수정하면 됨)
    firebase.ts
    hash.ts
```

## 7. 참고 사항

- BGM 자동재생은 브라우저 정책상 사용자의 첫 터치/클릭 이후에만 가능합니다
  (`BgmToggle.tsx`에서 처리).
- 방명록 삭제는 클라이언트에서 비밀번호를 SHA-256으로 해시해 저장된 값과 비교하는 방식입니다.
  더 강한 보안이 필요하면 Cloud Functions로 검증 로직을 서버로 옮기는 것을 권장합니다.
- 모든 섹션은 `max-width: 480px` 기준 모바일 레이아웃으로 고정되어 있습니다.
