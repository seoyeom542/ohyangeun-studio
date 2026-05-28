# 오양은 스튜디오 (ohyangeun-studio)

시각장애인 크리에이터 **오양은**의 인스타툰 & 쇼츠 제작 툴.

브랜드/콘텐츠 방향과 로드맵은 [CLAUDE.md](./CLAUDE.md) 참고.

## 기술 스택

- Next.js 16 (App Router) + React 19
- Tailwind CSS v4 (브랜드 토큰은 [src/app/globals.css](src/app/globals.css)의 `@theme`에 정의)
- Supabase (`@supabase/ssr`)
- Leonardo AI REST API _(예정)_

## 개발 시작

```bash
cp .env.example .env.local   # Supabase 키 입력
npm install
npm run dev
```

http://localhost:3000 접속.

## 디렉토리

```
src/
├─ app/
│  ├─ page.tsx          # 랜딩
│  ├─ editor/           # 에디터 (캔버스 + AI 패널)
│  └─ episodes/         # 에피소드 목록
├─ components/          # 공용 컴포넌트 (BrandHeader 등)
└─ lib/
   ├─ supabase/         # 브라우저/서버 클라이언트
   └─ types.ts
```

## Phase 1 진행 상황

- [x] 프로젝트 스캐폴딩 + 브랜드 디자인 토큰 적용
- [x] 기본 UI 골격 (랜딩 / 에디터 / 에피소드)
- [x] Supabase 클라이언트 셋업
- [ ] Leonardo AI API 연동
- [ ] 캔버스 라이브러리 통합 (Fabric.js or Konva.js)
- [ ] 말풍선 + 텍스트 추가
- [ ] 1:1 / 4:5 export
- [ ] 에피소드 저장 & 컷 정렬 (Supabase 스키마 설계)
