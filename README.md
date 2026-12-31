# M3U Live Player — GitHub Pages 배포용

아이폰 `파일` 앱 미리보기(Quick Look)에서는 보안상 JavaScript가 실행되지 않으므로,
GitHub Pages(`https://`)에 올려 Safari로 열어 **`홈 화면에 추가`**하시면 앱처럼 바로 사용할 수 있습니다.

## 30초 배포 방법
1. GitHub에서 새 저장소 생성 (예: `m3u-player`, **Public**)
2. 이 폴더의 파일 전부(`index.html`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`, `.nojekyll`)를 **Upload files**로 올려 Commit
3. 저장소 **Settings → Pages → Build and deployment → Branch: `main` / `/ (root)` → Save**
4. 1분 뒤 생성된 `https://<아이디>.github.io/m3u-player/` 주소를 아이폰 **Safari**로 열기
5. 하단 공유 버튼 → **홈 화면에 추가**

## 참고
- 표준 `AES-128` 암호화 스트림은 자동 복호화(또는 상단 `🔑 AES` 설정으로 수동 키/프록시 지정)됩니다.
- `http://` 비보안 스트림(예: 포트 `8000` 중계 주소)은 HTTPS 웹 보안상 브라우저에서 차단되므로, 해당 채널은 `VLC` 앱으로 여는 것이 확실합니다.
- 상용 DRM(Widevine·FairPlay)은 정당한 라이선스 서버/인증서가 있는 경우에만 `🔑 AES` 모달에서 설정해 사용할 수 있습니다.

## v13
- 파일·붙여넣기·주소로 불러온 목록을 `📁 내 목록`에 보관(이름 변경·삭제)
- 방송 주소(m3u8 등) 하나를 입력하면 `내 방송` 목록에 등록
- m3u 안의 상대 주소 처리, 따옴표 안 쉼표가 있는 채널 이름 처리
- 다른 목록을 열어도 즐겨찾기 유지, 같은 파일 다시 선택 가능, EUC-KR 파일 지원
