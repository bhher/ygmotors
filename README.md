# YG모터스 홈페이지

네이버 블로그 [YG모터스](https://blog.naver.com/apm9952)를 바탕으로 만든 개인 브랜드 홈페이지입니다.

## 실행

```bash
npm install
npm run dev
```

## 카카오톡 상담

상담 링크는 `src/data/site.js`의 `kakaoUrl`에 연결되어 있습니다. 관리자 페이지의 사이트 설정에서도 바꿀 수 있습니다.

## Firebase

1. `.env.example`을 복사해 `.env.local`을 만들고 Firebase 웹 앱 설정값을 넣습니다.
2. Firebase Authentication에서 이메일/비밀번호 로그인을 켭니다.
3. Firestore와 Storage를 생성합니다.
4. `firestore.rules`, `storage.rules`를 배포합니다.
5. `/admin/login`에서 관리자 계정을 만든 뒤 대시보드의 **기존 콘텐츠 Firebase에 저장**을 누릅니다.

환경 변수가 없으면 `/admin/login`에서 Firebase 설정 JSON을 붙여 넣을 수도 있습니다.

## 콘텐츠 수정

- 연락처, 주소: `src/data/site.js` 또는 관리자 사이트 설정
- 카테고리: `src/data/categories.js`
- 게시글: 관리자 시공사례 관리, 또는 `src/data/posts.js`
- 이미지: `public/images/`

## 배포

Vercel 또는 Netlify에 연결하면 됩니다. SPA 라우팅을 위해 `vercel.json`과 `public/_redirects`가 포함되어 있습니다. 배포 환경에도 `VITE_FIREBASE_*` 값을 넣어 주세요.
