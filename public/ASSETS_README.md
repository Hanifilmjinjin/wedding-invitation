# 필요한 미디어 파일 목록

아래 파일들을 이 `public/` 폴더(또는 하위 폴더)에 실제 파일로 교체해서 넣어주세요.
파일명과 경로는 코드에서 그대로 참조하고 있으므로 **이름을 동일하게 유지**해야 합니다.

| 경로 | 용도 | 권장 사양 |
|---|---|---|
| `/public/main-photo.jpg` | TitleCard 메인 사진 | 세로형, 1200x1600px 이상 |
| `/public/groom.jpg` | 신랑 프로필 사진 | 정방형, 600x600px 이상 |
| `/public/bride.jpg` | 신부 프로필 사진 | 정방형, 600x600px 이상 |
| `/public/invitation.png` | 손글씨 이미지 (배경 투명 PNG 권장) | 가로 400px 내외 |
| `/public/gallery/1.jpg` ~ `/public/gallery/30.jpg` | 갤러리 사진 30장 | 정방형 또는 4:5, 1000px 이상 |
| `/public/bgm.mp3` | 배경음악 | mp3, 3~5분 내외 권장 (용량 최소화) |
| `/public/kakao.jpg` | 카카오톡 공유 썸네일 | 800x800px, 1MB 이하 권장 |
| `/public/wedding-video.mp4` | 식전 영상 (VideoSection) | 세로형 mp4, 용량 최대한 작게(30MB 이하 권장) |
| `/public/video-poster.jpg` | 영상 재생 전 썸네일 | 세로형, 영상의 첫 장면 캡처 추천 |

현재 저장소에는 실제 이미지/음원 파일이 포함되어 있지 않습니다(저작권 및 개인정보 보호를 위해
제외). 위 경로에 맞춰 파일을 추가한 뒤 `npm run dev`로 확인해 주세요.
