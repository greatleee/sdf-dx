# 지원서 Draft — 현대자동차그룹 SDF Manufacturing DX Senior Full-Stack Engineer

- 작성 시작: 2026-05-22
- 작성자: cd.lee.dev@gmail.com (+ Claude 검수 페어)
- 양식 출처: `docs/apply/form.md`
- **규칙**: H3(`###`) 아래 *제출 본문*은 plain text. markdown 문법 사용 금지. 검토 메모는 본문 *외부*에 blockquote로 분리.

## 진행 상태

| 항목 | 상태 | 분량 한도 | 비고 |
|---|---|---|---|
| 직장경력 — 무브 (2022.10~) | v2 작성 | 1000자 | 글자수 검증 대기 |
| 직장경력 — 스터디파이 (2021.04~2022.10) | 미진행 | 1000자 | CTO→FE 직책 변경 맥락 필요 |
| 직장경력 — 안자일렌 (2019.08~2021.03) | 미진행 | 1000자 | CTO 카드 수집 필요 |
| 직장경력 — 딥바이오 (2017.07~2019.08) | v1 raw, 검수 완료 | 1000자 | 압축 draft 미작성 |
| 자소서 Q1 — 강점·기여 | 미진행 | 800자 | trajectory + AI 메타 + 포트폴리오 bridge |
| 자소서 Q2 — 프로젝트·역할 | v1 작성, 1줄 수정 대기 | 800자 | CLOB 단일 |

---

## 직장 경력

### 무브 / 팀장 / 2022-10-01 ~

무브 / 개발팀 팀장 / 2022.10 ~ 현재

서비스: orbi.kr — 회원 150만, 평균 MAU 30만, peak HTTPS RPS 3,000의 수능 입시 커뮤니티 (15년+ 운영 레거시).

팀: 2인(팀장+주니어 1) → 5인으로 확장. 2024년 여름까지는 사실상 1인 운영. 백엔드·인프라·배포 의사결정 전권.

[인프라 현대화 — 입사 직후부터 진행 중]
- EC2 직접 운영 → ECS Fargate 전환, CI/CD 파이프라인 정리, Terraform 기반 IaC 도입. 결과: 입사 전 peak 시점마다 발생하던 downtime을 uptime 99.9%+로 안정화.
- IaC 도입 동기: 15년 누적 클라우드 리소스의 가시성 확보. "뭐가 어떻게 쓰이는지 모름"에서 코드로 선언된 인프라로.
- DB scale-out: read replica + RDS Proxy로 connection pool 압박 해소. Fargate cold-start는 autoscaling 임계 + 사전 알림으로 보강.

[레거시 현대화 — 진행 중]
- 15년 누적 코드베이스를 Strangler Fig 패턴으로 점진 마이그레이션. 신규 도메인은 새 스택, 레거시는 어댑터로 격리. 회귀 안전망은 E2E·integration 테스트 자동화 (사람이 반드시 봐야 할 케이스만 수동).

[엔지니어링 사상 — Functional Core / Imperative Shell + Bounded Context]
- Unit: 도메인 모델을 1급 함수로 (mock/stub/fake 0개, 1초 미만).
- BE Integration: CI는 실제 의존성 주입, 로컬은 stub/fake — 2단 분리.
- E2E: FE는 MSW 기반 fake server, BE는 별도 통합 시나리오.

[AI 활용]
2025년 Claude Code 도입 이후, Vibe coding을 넘어 spec-driven 개발 + Agentic 워크플로우를 팀 표준으로 정착.

[스택]
Python · Flask · FastAPI · SQLAlchemy · PostgreSQL · AWS (ECS Fargate · RDS · CloudFront) · Terraform · Claude Code.

---

> 검토 메모 — 무브
> - 양식 카운터로 1000자 이내 검증
> - 영문 직책 병기 여부 (예: Head of Engineering / Engineering Manager)
> - "사실상 1인 운영" 표현 강도 조절 여부 (senior 시그널 ↔ 확장성 의구심 양날)
> - 컷 우선순위: (a) Fargate cold-start 한 줄 (b) IaC 동기 한 줄 (c) 테스트 3-tier 디테일 압축

### 스터디파이 / 프론트엔드 개발자 / 2021-04-07 ~ 2022-10-01

(미진행 — 본문 없음)

> 검토 메모 — 스터디파이
> 카드 수집 필요:
> - 회사·제품 정의
> - CTO → FE 직책 변경 맥락. 본인 의도(낯선 도메인 탐독 패턴 증거) vs 다른 사정. 자소서 Q1 trajectory에도 영향.
> - FE 작업 범위·임팩트·기술 깊이
> - 다음 회사(무브)로 옮긴 맥락

### 안자일렌 / CTO / 2019-08 ~ 2021-03

(미진행 — 본문 없음)

> 검토 메모 — 안자일렌
> 카드 수집 필요 (가장 강한 senior 시그널 잠재):
> - 회사·제품 정의
> - CTO 책임 범위: 팀 규모, 기술 의사결정 권한, 채용·투자 관여
> - 빌드한 시스템·기술 결정·임팩트
> - 다음 회사로 옮긴 맥락

### 딥바이오 / software engineer / 2017-07 ~ 2019-08

(v1 raw 수령. 압축 draft 미작성)

원본 (사용자가 작성한 raw)

1. 병리 이미지 viewer / 딥러닝 기반 암 진단 보조 소프트웨어
   - 대용량 이미지 (5GB 이상, .tif 등) viewer (openslide)
   - 딥러닝 inference 비동기 큐로 RabbitMQ 사용

2. PCR 데이터 분석 소프트웨어
   - 사람이 눈으로 보고 하던 일을 100% 자동화 → 사람마다 달라지던 기준을 항상 일치하게
   - Machine Learning 기반 (DBSCAN) → 데스크톱 애플리케이션으로 병원에 납품
   - https://www.gencurix.com/sub_2_2.php
   - https://patentscope.wipo.int/search/ko/WO2021010670

3. 딥러닝 학습 리소스(GPU 서버) 관리 소프트웨어
   - GPU 리소스 관리에도 RabbitMQ
   - 유휴 학습 리소스 10% 이하 유지 (입사 전 dedicated 할당 방식, baseline 미측정)

스택: Python / Django / Flask, React / Redux, Docker, RabbitMQ, GCP

> 검토 메모 — 딥바이오
> 압축 draft 작성 시 보강 사항:
> - 본인 역할/책임 범위 (혼자/팀 일부)
> - 임팩트 숫자 (자동화로 단축된 시간, 도입 병원 수 등)
> - DBSCAN 선택 근거 1줄 (K-means/GMM 대비)
> - JD 매핑 어휘 (대용량 데이터 / 비동기 메시징 / 규제 산업 안정성)
> - 종결어미 통일 (~함 또는 평서형)
> - 1000자 한도 안에서 압축 (가장 오래된 경력이므로 분량 비대칭 의미 있음)

---

## 자기소개서

### Q1. 본인만의 차별화된 직무 강점과 이를 통해 당사에 기여할 수 있는 점에 대하여 기술해 주세요. (800자)

(미진행 — 본문 없음)

> 검토 메모 — Q1
> 슬롯 후보:
> - Trajectory: 의료 AI 엔지니어 → CTO → FE 개발자 → 풀스택 팀장 = "낯선 도메인을 빠르게 흡수하는 반복 패턴"
> - AI 활용 메타-인지: AI 출력을 어디까지 신뢰할지 판단의 흔적 (회계 모델 사례 인용 가능, Q2와 약한 중복 주의)
> - 운영 안정화 패턴: uptime 99.9% 같은 반복 가능한 운영 개선 카드
> - OT/제조 미경험 정직 표명 + SDF 포트폴리오 프로젝트 bridge (spec §1.3 정직성 정책 정렬)
> - 4개 회사 다 모인 후 작성

### Q2. 수행했던 주요 프로젝트의 내용 및 성과를 기재하고, 지원자분께서 맡았던 역할에 대하여 서술해 주세요. (800자)

orbi.kr 신제품 — CLOB 기반 Prediction Market

CLOB(Central Limit Order Book) 매칭 엔진을 기반으로 한 prediction market(Polymarket과 동일 카테고리)을 orbi.kr 신제품으로 설계·구현. 기획·설계·개발·QA·배포·운영까지 단독 수행.

[도메인 모델링]
- Bounded Context로 매칭 엔진·계정·시장 분리, BC 간 통신은 도메인 이벤트로 격리.    ※ 수정 대기 — 사실 정정 필요 (사용자가 실제로는 그렇게 안 했음)
- 회계 모델 설계 — 발행·유통량 정합성을 더블 엔트리로 보장, 인플레이션(이중 결제·미스매치) 차단.

[기술 결정]
- PostgreSQL. 체결은 DB trigger 기반, view는 polling(GitHub 등이 채택한 표준 패턴) — 실시간 push 없이 일관성 우선.
- 부하 테스트: 2,000 orders/sec, latency <500ms 확인.

[AI 활용과 판단의 흔적]
- 작성 Claude Code, 리뷰 Codex review bot — 작성·리뷰 lane 분리. 디자이너·기획자 없이 단독.
- 회계 모델은 AI 초안 위에 본인이 도메인을 학습해 합리성을 점검. AI 출력을 어디까지 신뢰할지의 판단 흔적이 코드와 결정 기록에 그대로 남음.

[결과]
기획부터 production 배포 준비 완료까지 3주.

---

> 검토 메모 — Q2
> 수정 대기 (사용자 결정 필요):
> - "BC 간 통신은 도메인 이벤트로 격리" — 사용자가 실제로 그렇게 하지 않음. 사실에 맞게 삭제 또는 약화 권장. 추천: "Bounded Context로 매칭 엔진·계정·시장 모듈 분리"로 약화하고 통신 방식 언급 빼기.
> - "디자이너·기획자 없이" 표현 강도 조절 여부
> - "인플레이션(이중 결제·미스매치)" 풀어쓰기 (금융 비전공 평가자 대비). 대안: "발행량과 유통량 불일치 차단"
> - 시점 표현 (현재는 "준비 완료"로 시점 빼둠. 날짜 박을지 검토)
> - 글자수 검증 (양식 카운터로 800자 이내)

---

## 다음 진행 우선순위

1. 무브 v2 글자수 검증 + 컷 결정
2. Q2 "BC 간 통신" 줄 정정 결정 → v2
3. 안자일렌 (CTO) 카드 수집 → draft
4. 스터디파이 카드 수집 (CTO→FE 맥락 포함) → draft
5. 딥바이오 압축 draft
6. Q1 trajectory 작성 (4개 회사 모인 뒤)
