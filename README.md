# choi-search

네이버 뉴스 검색 서비스의 프론트엔드입니다. React와 Vite로 작성되었으며, 검색 API 서버(`choi-indexer`)를 호출해 뉴스를 검색하고 보여줍니다.

## 주요 기능

- 키워드 전문(全文) 검색 (제목 + 본문)
- 카테고리(정치/경제/사회/생활문화/세계/IT과학/오피니언) 및 날짜별 필터링
- 최근 뉴스 롤링 표시
- 페이지네이션

## 기술 스택

- React 18
- React Router
- Vite

## 시작하기

```bash
npm install
npm run dev
```

개발 서버는 `/search` 요청을 `http://localhost:8080`으로 프록시합니다. 프록시 대상은 `vite.config.js`에서 변경할 수 있습니다.

## 백엔드 API 주소 설정 (local / prod)

`VITE_API_BASE_URL` 환경 변수로 호출할 백엔드 주소를 분기합니다. Vite가 실행 모드에 따라 파일을 자동으로 읽습니다.

| 파일 | 적용 시점 | 값 |
| --- | --- | --- |
| `.env.development` | `npm run dev` | 비워둠 (dev 서버 프록시가 `localhost:8080`으로 전달) |
| `.env.production` | `npm run build` | 실제 운영 API 주소 (예: `https://api.your-domain.com`) |

로컬에서만 다른 주소로 테스트하고 싶다면 커밋되지 않는 `.env.local`을 만들어 덮어쓰면 됩니다.

### 빌드

```bash
npm run build
npm run preview
```

## 개발자

최성훈 · [blue920708@naver.com](mailto:blue920708@naver.com)
