# 까치커피바 (GGachi Coffee Bar) 웹사이트

대전 유성구 까치커피바 랜딩 페이지 + 메뉴 + 챗봇 예약 + 관리자 페이지.

## 실행

```bash
npm install
npm run dev      # 개발 서버 (http://localhost:5173)
npm run build    # 프로덕션 빌드
npm run preview  # 빌드 결과 미리보기
```

## 구성

| 경로      | 설명                                                       |
| --------- | ---------------------------------------------------------- |
| `/`       | 랜딩 페이지 (소개 · 구독권 · 시그니처 · 이용안내 · 위치)   |
| `/menu`   | 메뉴 페이지 (PC 4열 / 모바일 2열, 메뉴만)                  |
| `/admin`  | 관리자 페이지 (로그인 후 예약 확인)                        |
| 챗봇      | 우측 하단 플로팅 버튼 — FAQ + 메뉴 예약                    |

## 관리자 로그인 (목업)

- 아이디: `admin`
- 비밀번호: `0000`

## 데이터 저장

현재는 **DB 없이 localStorage 목업**으로 동작합니다.

- 예약: `localStorage["gachi_reservations"]`
- 관리자 세션: `sessionStorage["gachi_admin_auth"]`

### Supabase 연동 (추후)

`src/lib/storage.ts` 의 함수들은 모두 `async` 로 작성되어 있어,
내부 구현만 Supabase 호출로 교체하면 화면 코드 변경 없이 전환됩니다.

```ts
// 예시: addReservation 내부를 supabase.from('reservations').insert(...) 로 교체
```

## 메뉴/정보 수정

- 메뉴: `src/data/menu.ts`
- 카페 정보(주소·연락처·영업시간 등): `src/data/info.ts`
- 챗봇 FAQ: `src/components/Chatbot.tsx` 의 `FAQ` 배열
