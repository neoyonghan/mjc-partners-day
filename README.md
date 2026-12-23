# MJC 산학협력 PARTNERS DAY 2027 : 성과공유회 — 사전 접수

명지전문대학 산학협력단 성과공유회(2027. 1. 28.(목) 10:00, 호텔 나루 서울 엠갤러리) 사전 접수 페이지입니다.

- 배포: https://mjc-partners-day-2027.vercel.app/
- 관리자 화면: https://mjc-partners-day-2027.vercel.app/admin (또는 주소 끝에 `?admin`, Supabase 계정 로그인). `build.js`가 `index.html`에서 `admin.html`을 만듭니다.
- 사전 접수 기간: 2026. 12. 20.(일) ~ 2027. 1. 20.(수)

## 구성

- `index.html` 한 파일로 된 정적 페이지 (빌드 과정 없음)
- 저장소: Supabase (`pd_submit`, `pd_lookup`, `pd_update`, `pd_cancel`, `pd_seats`, `pd_is_admin`, `pd_admin_list`, `pd_admin_set` RPC)
- 페이지에 들어 있는 Supabase 키는 브라우저용 공개(publishable) 키입니다. 데이터 접근 권한은 Supabase의 RLS와 RPC 함수에서 제한합니다.

## 주요 기능

- 참여 구분: 프리미엄 가족회사 · 일반 가족회사 · ICC협의회 회원사 · 일반 산업체/유관기관 · 교원 · 직원
- 개인별 신청, 또는 대표 신청 + 동반자 추가(같은 기관 최대 3명, 각자 접수번호·명찰 발급)
- 정원 관리(산업체·기관 120 / 교직원 80), 초과 시 대기 접수
- 접수번호 + 휴대전화로 내 접수 조회 · 수정 · 취소
- QR 접수증, 관리자 집계 · CSV · 명찰 인쇄 파일(A4 8매, 90×60mm)
- 현장 등록: 관리자 화면 '현장 등록'(또는 주소 끝 `?checkin`). 명찰 QR을 카메라·QR 스캐너로 읽거나 휴대전화 번호(끝 4자리 가능)로 찾아 등록. 경품 추첨은 현장 등록자만 대상. 접수 목록의 '현장 등록' 체크로도 등록
