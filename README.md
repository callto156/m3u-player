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

## v14
- `📁 내 목록`의 이름 변경·삭제를 브라우저 `prompt()`/`confirm()` 대신 화면 안 입력창·2단계 삭제 확인으로 처리(iOS PWA/WKWebView에서도 동작)
- 프록시 연동 강화: 프록시가 설정되면 플레이리스트 받기도 프록시 경유, `#EXTVLCOPT:http-referrer`/`http-user-agent`를 읽어 `&ref=`/`&ua=`로 전달, `?proxy=<인코딩된 주소>` 링크로 프록시 설정 미리 채우기
- 목록 보관 안정화: 고유 ID 생성, 이름이 같아도 내용이 다른 파일/붙여넣기 목록은 `이름 (2)`로 새로 보관, 저장된 주소 목록을 다시 열 때 IndexedDB 재저장 안 함, 삭제 실패 시 오류 안전 처리
- M3U 파싱 보강: 닫히지 않은 따옴표·이스케이프 따옴표 처리, `#EXTINF` 없는 상대 주소 스트림 허용, `내 방송` 이름 줄바꿈 제거, 최근/검색 항목 즐겨찾기 정리
- 서비스워커 캐시 `m3u-player-shell-v14` 및 고정 버전 hls.js CDN stale-while-revalidate 캐시
