# ohyangeun-studio

> 시각장애인 크리에이터 '오양은'의 인스타툰 & 쇼츠 제작 툴
> 추후 다른 장애인 크리에이터도 사용할 수 있는 앱 서비스로 확장 예정

---

## 브랜드 정보

| 항목 | 내용 |
|------|------|
| 브랜드명 (한국어) | 오양은 |
| 브랜드명 (영문) | ohyangeun |
| 채널 핸들 | @ohyangeun |
| 컨셉 | 경증 시각장애인의 일상을 따뜻하고 귀엽게 담은 인스타툰 & 쇼츠 |

---

## 브랜드 디자인

### 컬러 팔레트

**메인 — 실버 계열**
| 이름 | HEX | 용도 |
|------|-----|------|
| Silver Light | `#E8EAED` | 배경 |
| Silver Mid | `#C0C4CC` | 테두리, 구분선 |
| Silver Deep | `#8E929E` | 보조 텍스트 |
| Charcoal | `#2C2F36` | 메인 텍스트 |
| White | `#FFFFFF` | 여백 |

**포인트 — 파스텔 계열**
| 이름 | HEX | 용도 |
|------|-----|------|
| **Peach** ⭐ | `#FAD4C0` | 메인 포인트 컬러 (캐릭터 주색) |
| Lavender | `#D9D4F0` | 보조 포인트 |
| Sky | `#BFE3F5` | 보조 포인트 |
| Mint | `#C2EDDF` | 보조 포인트 |

### 캐릭터 설정
- 뺑글이 안경 (두꺼운 도수 안경, spiral lens)
- 모자 착용 (햇빛 때문에 항상 착용 — 버킷햇 or 캐주얼 캡)
- 카와이 / 치비 스타일
- 메인 컬러: Peach `#FAD4C0`
- 이미지 생성 툴: **Leonardo AI**

**Leonardo AI 프롬프트 (캐릭터 기본형)**
```
cute chibi character, girl wearing thick round glasses with spiral lens,
wearing a casual cap/bucket hat, soft and kawaii style, simple clean lines,
pastel peach tone (#FAD4C0), silver and peach color palette,
friendly expression, webtoon illustration style, white background, full body
```

---

## 콘텐츠 방향

- **장르**: 일상 에피소드 웹툰 (경증 시각장애인의 시점)
- **포맷**: 인스타툰 4~10컷 (1:1 or 4:5), 쇼츠 병행
- **더빙**: 본인 직접 녹음
- **업로드 주기**: 주 1~2회 목표
- **소재**: 시각장애 관련 일상 에피소드 (햇빛 눈부심, 안경 도수, 일상의 불편함과 유머 등)

---

## 기술 스택

```
Frontend   : Next.js + Tailwind CSS
Backend    : Next.js API Routes
캔버스 편집  : Fabric.js 또는 Konva.js
AI 이미지   : Leonardo AI REST API
DB / Auth  : Supabase
영상 export : Remotion 또는 FFmpeg (Phase 2)
배포        : Vercel
```

---

## 개발 로드맵

### Phase 1 — MVP (개인 작업 툴)
> 목표: 서연님 본인이 인스타툰 작업할 수 있는 환경 구축

- [ ] Leonardo AI API 연동 및 이미지 생성
- [ ] 캔버스에 말풍선 + 텍스트 추가 기능
- [ ] 인스타 사이즈(1:1, 4:5) export
- [ ] 에피소드 저장 & 관리 (Supabase)
- [ ] 컷 순서 정렬 & 미리보기

### Phase 2 — 쇼츠 제작 기능
- [ ] 컷 이미지 → 영상 자동 조합
- [ ] 더빙 오디오 싱크
- [ ] 영상 export (MP4)

### Phase 3 — 앱 서비스화
- [ ] 멀티유저 지원
- [ ] 구독 or 크레딧 수익 모델
- [ ] 장애인 크리에이터 특화 접근성 기능
- [ ] 랜딩페이지 & 마케팅

---

## 현재 진행 상황

- [x] 브랜드명 확정 (오양은 / ohyangeun)
- [x] 컬러 팔레트 확정
- [x] 캐릭터 방향 확정 (Leonardo AI로 생성 예정)
- [ ] 캐릭터 이미지 생성
- [ ] 로고 확정
- [ ] SNS 채널 선점 (@ohyangeun)
- [ ] Leonardo AI API 키 발급
- [ ] MVP 개발 시작

---

## 참고 사항

- 개발자 본인이 7년차 풀스택 개발자 (현업 재직 중)
- 경증 시각장애인 당사자로서 접근성 고려 필수
- 장기적으로 시각장애인 관련 사업화 및 연구 활동 계획
- 콘텐츠 → 수익화 → 사업화 → 연구/강의 순서로 단계적 확장 예정
