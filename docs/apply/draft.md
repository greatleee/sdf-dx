# 지원서 Draft — 현대자동차그룹 SDF Manufacturing DX Senior Full-Stack Engineer

- 작성 시작: 2026-05-22
- 작성자: cd.lee.dev@gmail.com (+ Claude 검수 페어)
- 양식 출처: `docs/apply/form.md`
- **규칙**: H3(`###`) 아래 *제출 본문*은 plain text. markdown 문법 사용 금지. 검토 메모는 본문 *외부*에 blockquote로 분리.

## 진행 상태

| 항목 | 상태 | 분량 한도 | 비고 |
|---|---|---|---|
| 직장경력 — 무브 (2022.10~) | v6 ACCEPT | 1000자 | 975자 |
| 직장경력 — 스터디파이 (2021.04~2022.10) | v4 ACCEPT | 1000자 | 869자 |
| 직장경력 — 안자일렌 (2019.08~2021.03) | v6 ACCEPT | 1000자 | 474자 + 양식 특이사항 별도 |
| 직장경력 — 딥바이오 (2017.07~2019.08) | v4 ACCEPT | 1000자 | 701자 |
| 자소서 Q1 — 강점·기여 | v1 ACCEPT | 800자 | 694자 |
| 자소서 Q2 — 프로젝트·역할 | v4 ACCEPT | 800자 | 792자 |

---

## 직장 경력

### 무브 / 팀장 / 2022-10-01 ~

orbi.kr : 회원 약150만, peak HTTP RPS 3,000의 수능 입시 커뮤니티 (15년+ 운영 레거시)

팀 : 2인(팀장+주니어 1) → 5인으로 확장. 기술 의사결정 전권.

[AI 활용]
2025년 Claude Code 도입 이후, Vibe coding을 넘어 spec-driven 개발 + Agentic Engineering을 팀 표준으로 정착.

[인프라 현대화]
1. EC2 직접 운영 → ECS Fargate 전환, CI/CD 파이프라인 정리. Fargate cold-start는 오토스케일링 조절, 사전 알림으로 보강.
2. RDB 최적화: read replica + RDS Proxy로 connection pool 압박 해소. Slow query 최적화.
3. 모니터링 / 로깅 / 알람 도입. (Datadog)
=> 적은 인원으로 안정적인 운영이 가능해짐. 최근 2년 업타임 99.9%+.

4. IaC(Terraform) 도입.
=> 인프라 프로비저닝에 사용하는 시간 거의 0.

[레거시 현대화 및 테스트 코드 작성]
1. 15년+ 누적 코드베이스를 Strangler Fig 패턴으로 점진 마이그레이션.
2. FE와 BE 모두에 Functional Core / Imperative Shell 도입. 비즈니스 로직을 순수 함수로 구현하여 mock/stub/fake 0개로 비즈니스 로직 테스트.
3. BE Integration test: 로컬 개발 때는 stub/fake 기반, CI에서는 실제 의존성 주입.
4. E2E test: 로컬 개발 때는 FE만 MSW 기반 fake server를 이용하여 진행, CI에서 QA 자동화 수준으로 BE까지 결합해 진행.

[스택]
Python · Flask · FastAPI · SQLAlchemy · PostgreSQL · AWS (ECS Fargate · RDS · CloudFront) · Terraform · Typescript · React · Vite.

---

> 검토 메모 — 무브 (v6에서 대부분 close out)
> 해결:
> - 글자수 975/1000 ✅
> - "사실상 1인 운영" 표현 → 삭제 (양날 리스크 회피)
> - 컷/보강 우선순위: 본문 재구성으로 해결. coverage 인플레이션 제거, FC/IS 3-tier 디테일 복원, FE(TS·React·Vite) 시그널 추가, Datadog 모니터링 보강
> - 미들웨어(OPC UA/MQTT/Kafka) 누락 → 무브가 아니라 딥바이오 RabbitMQ(transferable) + Q1 trajectory(OT 미경험 정직)에서 처리하기로 분배
> 잔여 미결:
> - 영문 직책 병기 여부 (예: Head of Engineering / Engineering Manager)
> - "Slow query 최적화" 톤 (1990년대 표현 → "쿼리 플랜/인덱스 점검" 등 행위 서술 대안, 25자 cushion 안에 가능)
> - 양식 textarea 빈 줄(`\n\n`) 보존 여부 — 제출 직전 미리보기 확인

### 스터디파이 / 프론트엔드 개발자 / 2021-04-07 ~ 2022-10-01

성인 교육 B2C SaaS 스타트업(studypie.co, 시리즈 A).
BE 개발자로 입사 후 회사 필요에 따라 FE senior role로 전환.

[BE → FE 전환]
1. 신규 SaaS 제품 착수. 복잡한 form 다수 → FE 인력 부족.
2. mid/senior FE 채용 난항, BE 충원 가능.
3. 본인이 FE 전환 자원. 조건은 FE 아키텍처·의사결정 주도권. 신입 FE 1명 추가 채용 → FE 3인 팀, 본인 senior role.
4. BE 시기 작업: Django 기반 기존 서비스 유지보수 + 신규 BE 일부.

[신규 SaaS 제품 FE - Svelte 도입]
1. 아키텍처 본인 단독 결정. 프레임워크 Svelte 선택 (React 아님).
2. 선택 근거: 팀 구성(mid 2 + 신입 1)에 코드량·패턴 복잡도(특히 store)가 작은 프레임워크가 유리. 인력 capacity와 아키텍처 매칭.
3. 신규 SaaS 제품 FE 0→1 빌드 (FE 3인 팀 협업).

[동영상 스트리밍 in-house 전환 - Vimeo → AWS 자체 파이프라인]
1. UGC(사용자 업로드 강의) 도입에 맞춰 외부 서비스(Vimeo) → 자체 파이프라인으로 교체.
2. 인코딩(MediaConvert) → 스토리지(S3) → 스트리밍(CloudFront) 전 구간 단독 구현. 인코딩 큐는 RabbitMQ.
3. 관련 기본 FE까지 본인 단독 빌드. 최적화·세부 세팅은 다른 개발자 협업.
4. 퇴사 시기를 미루면서까지 작업 마무리 후 인계.

[스택]
Python · Django · Svelte · JavaScript · HTML · CSS · AWS (MediaConvert · S3 · CloudFront) · RabbitMQ

> 검토 메모 — 스터디파이 (v4에서 close out)
> 해결:
> - 글자수 869/1000 (무브 89%) — 카드 강도에 비례한 분량.
> - 이전 메모의 "CTO → FE 직책 변경 맥락" 표현은 잘못이었음. 정확히는 안자일렌 CTO → 스터디파이 BE → FE 전환. BE→FE 전환은 단순 강등 아님 — 회사 필요에 자원 + FE 주도권 협상 + senior role 확보. 본문 [BE → FE 전환] 블록에서 선제 해명.
> - 풀스택 시그널 본질 강화: FE senior role 시기에 *BE/인프라(스트리밍 파이프라인) 단독 빌드*. 직군명 Senior Full-Stack과 정렬.
> - Svelte 선택 근거 명시 (React 아님, 팀 capacity 매칭) — JD line 53 "판단 흔적" 정렬.
> - 🎯 동영상 스트리밍 in-house 카드: Vimeo → AWS(MediaConvert/S3/CloudFront) buy→build 결정 + 단독 실행. 인코딩 큐 RabbitMQ.
> - 미들웨어 카드 4회째: 딥바이오 RabbitMQ 2 + 안자일렌 1 + 스터디파이 1. JD line 42 매핑 매우 강함.
> - "퇴사 시기 미루면서까지 마무리 후 인계" — 책임감/인계 완결성 senior 시그널.
> - 이직 motivation("기술 챌린지 집중 환경으로")은 자소서 Q1 trajectory 영역으로 분배. 본문 미포함.
>
> 잔여 미결:
> - BE 시기 기간 (입사 후 약 N개월) 모호 — 사용자 답 받으면 [BE → FE 전환] 4번에 보강 가능.
> - 스트리밍 파이프라인 정량 (영상 수 / 시간 / 동시 시청자) — 입증 가능하면 cushion 131자 안에 보강.

### 안자일렌 / CTO / 2019-08 ~ 2021-03

심리상담사 대상 SaaS 스타트업.
seed 단계 공동 창업, 본인 자본금 투입.
엔지니어 2인(본인 포함), 전체 4인 팀.
CTO로서 기술·사업·투자·영업 전반에 대한 공동 책임. 대표는 도메인 전문가(심리상담사).

[제품 0→1 풀 사이클]
1. PoC 본인 단독 시작 → 도메인 전문가(대표) 영입 → 팀 빌딩 → 출시·운영까지 주도.
2. data privacy 민감 도메인 → 클라우드 SaaS가 아니라 데스크톱 앱(Vue + Electron)으로 의도적 선택.
3. 외부 Speech To Text model API 사용을 RabbitMQ로 스케줄링.
4. 예비창업패키지(국가지원금 1억원) 선정. 실 운영 사용자 100~200명.

[회고 - 시장 판단 미스]
출시·운영은 완료했으나 시장 규모·타겟 고객층의 지불 의향을 과대 추정. 모두 동의하에 사업을 정리하기로 결정.

[스택]
Vue · Electron · RabbitMQ

양식 특이사항 (본문 외, 양식의 "특이사항/비고" 필드로):
'법인 설립 및 폐업' / '국가지원금 수령 및 소진' 일정으로 인해 지원서에 명시한 입/퇴사일과 실제 근무 기간 (2019-08 ~ 2021-03)이 상이합니다.

> 검토 메모 — 안자일렌 (v6에서 close out)
> 해결:
> - 글자수 474/1000 (본문) + 양식 특이사항 별도 분리
> - 매출 표현 삭제 (입증 자료 없음)
> - "대표와 친구" / "지분 균등 분배 계약" 컷 (객관성 부족 인상 회피)
> - 톤: 무브/딥바이오와 동일 명사/평서 혼용
> - GCP/Azure 컷 → 깊이 없는 스택은 정직성 일관으로 제거. 핵심만 Vue·Electron·RabbitMQ.
> - "공동 책임" / "모두 동의하에" → 정직성 강화 (대표·팀과 공동 결정 명시)
> - 🎯 STT API + RabbitMQ 스케줄링 카드 추가 → JD line 42 미들웨어 매핑 강화. 딥바이오 RabbitMQ 2회 + 안자일렌 1회 = 미들웨어 카드 3회 노출.
> - 양식 입/퇴사일과 실제 근무 기간 불일치 → 특이사항으로 선제 해명
>
> 잔여 미결:
> - 이직 맥락(스터디파이로 BE→FE 전환)은 자소서 Q1 trajectory 영역으로 분배함. 안자일렌 본문엔 미포함.

### 딥바이오 / software engineer / 2017-07 ~ 2019-08

의료 AI 스타트업. 병리·PCR 진단 SW 개발과 사내 ML 인프라 관리를 담당함.

[PCR 데이터 분석 자동화 소프트웨어 - 병원 납품]
1. 기존: 분석자가 그래프 보고 cutoff 판단 → 사람마다 기준 편차.
2. PoC (단독): DBSCAN으로 자동화 가능성 입증. 클러스터 개수 사전 지정 불필요, noise point 분리한다는 점이 도메인에 적합하다고 판단함.
3. 프로덕트-알고리즘 (공동 기여): 자체 특허 알고리즘(등록번호 1022614740000, 3번째 공동 발명자)을 주 알고리즘으로 사용. DBSCAN은 보조.
4. 프로덕트-패키징 (단독): 데스크톱 SW로 프로덕트화. 기획/디자인/개발/배포 전부 담당.

[대용량 병리 이미지 웹 viewer + 딥러닝 inference 파이프라인]
1. 5GB+ whole-slide image(.tif)를 openslide 기반 타일링·렌더링.
2. 딥러닝 inference는 RabbitMQ 비동기 큐로 디커플링 — 추론 부하와 viewer UX 분리.

[GPU 학습 리소스 스케줄러]
1. GPU 서버 풀을 RabbitMQ 작업 큐로 추상화.
2. 입사 전 dedicated 할당 방식 → 작업 단위 동적 스케줄링.
=> 유휴 GPU 비율 개선.

[스택]
Python · Django · Flask · React · Redux · Docker · RabbitMQ · GCP

> 검토 메모 — 딥바이오 (v2에서 close out)
> 해결:
> - 글자수 657/1000 ✅ (무브 975자의 67% — 가장 오래된 경력 비대칭 적절)
> - 본인 역할/책임 범위 → PCR 블록에 "단독" 2회 명시(PoC + 프로덕트화), 특허 알고리즘은 "공동 발명"으로 균형. 30% 기여 숫자는 미기재(과도한 디테일 회피).
> - DBSCAN 선택 근거 ✅
> - JD 매핑: RabbitMQ 2회(line 42 미들웨어) / 5GB+ whole-slide(line 9 대규모 데이터) / 병원 납품(line 30 mission-critical) 동시 확보.
> - 종결어미 → 무브와 동일 명사/평서 혼용.
> 잔여 미결:
> - 의료기기 인허가 받았는지 확인 → 받았다면 "의료기기 인허가 후 병원 납품"으로 한 줄 강화 가능(cushion 343자 안).
> - PCR 자동화 임팩트 숫자(단축 시간/도입 병원 수)는 없음으로 확정 가능한지.
>
> 원본 raw (archive):
> 1. 병리 이미지 viewer / 딥러닝 기반 암 진단 보조 SW — 대용량 이미지(5GB+ .tif) viewer(openslide), 딥러닝 inference 비동기 큐 RabbitMQ
> 2. PCR 데이터 분석 SW — 사람 눈 판단 100% 자동화, ML(DBSCAN) 기반, 데스크톱 앱으로 병원 납품. https://www.gencurix.com/sub_2_2.php / https://patentscope.wipo.int/search/ko/WO2021010670
> 3. 딥러닝 학습 리소스(GPU) 관리 SW — GPU 관리에도 RabbitMQ, 유휴 10% 이하(입사 전 dedicated 할당, baseline 미측정)
> 원본 스택: Python / Django / Flask, React / Redux, Docker, RabbitMQ, GCP

---

## 자기소개서

### Q1. 본인만의 차별화된 직무 강점과 이를 통해 당사에 기여할 수 있는 점에 대하여 기술해 주세요. (800자)

[AX 트랙 레코드]
현재 사내 팀 전반의 AX(AI Transformation)를 주도하고 있습니다. 내부 워크플로우용 Claude Code Plugin을 직접 개발해 팀 표준으로 정착시켰고, 외부 강의도 2024년 1회, 2026년 6월 1회 예정으로 진행합니다. Vibe coding을 넘어 spec-driven 개발과 Agentic Engineering을 일상 워크플로우로 만든 트랙 레코드가 있습니다.

[AI 시대의 풀스택 감각]
AI 활용 개발에서는 R&R 경계가 필연적으로 뭉개집니다. 한 명의 개발자가 기획·디자인·구현·QA를 동시에 수행하는 일이 늘어나면서, 개발자의 인접 감각 — 디자인·기획·Product Taste·도메인 습득 속도·사용자 관점 — 의 가치가 오히려 커진다고 봅니다. 저는 의료 AI 엔지니어 → CTO → 풀스택 팀장 트랙에서 매번 낯선 도메인을 단기간에 흡수하고 제품을 0→1로 빌드해온 흔적이 있습니다. Q2의 Binary Prediction Market(기획·디자인·설계·개발·QA·배포·운영 단독)이 그 압축 예시입니다.

[SDF에 대한 정직한 정렬]
OT/제조 도메인을 직접 다뤄본 경험은 없습니다. 다만 SDF가 추구하는 OT-IT 융합과 AI 기반 SW 전환은 낯선 도메인을 빠르게 흡수하면서 AI 활용 트랙 레코드를 가진 풀스택 엔지니어가 가장 잘 메울 수 있는 자리라고 생각합니다.

> 검토 메모 — Q1 (v1에서 close out)
> 해결:
> - 글자수 694/800 (cushion 106자)
> - 톤: ~합니다 서술 (자소서 관행, "기여 제안" 느낌)
> - 슬롯 구조: AX 트랙 레코드 / AI 시대 풀스택 감각 / SDF 정직 정렬 (3블록)
> - Trajectory: 별도 슬롯 안 두고 [AI 시대의 풀스택 감각] 블록의 증거로 implicit 포함 (의료AI → CTO → 풀스택 팀장 trajectory + Q2 cross-reference)
> - OT/제조 미경험 정직 표명 + SDF 정렬 bridge ✅
> - AI 활용 메타-인지 → Q2의 Agentic Engineering 블록과 분담. Q1은 AX 트랙 레코드 + 풀스택 감각 thesis 중심.
> - 사용자 키워드 2개 (AX / 풀스택 감각) 그대로 반영.
>
> 잔여 미결 (cushion 106자 안에서 보강 옵션):
> - 외부 강의 주제/주최 1줄 명시 가치 있나
> - Youtube 출처(https://www.youtube.com/watch?v=PplmzlgE0kg) — 본문 인용 비추(자소서 외부 링크 부적절), 단순 참고용으로 받음

### Q2. 수행했던 주요 프로젝트의 내용 및 성과를 기재하고, 지원자분께서 맡았던 역할에 대하여 서술해 주세요. (800자)

orbi.kr 의 신제품 - CLOB 기반 Binary Prediction Market

CLOB(Central Limit Order Book) 매칭 엔진을 기반으로 한 binary prediction market(예: Polymarket)을 신제품으로 설계·구현.
AI를 활용해, 기획 · 디자인 · 설계 · 개발 · QA · 배포 · 운영까지 단독 수행.

[Agentic Engineering]
1. 작성 Claude Code, 리뷰 Codex review bot.
2. Harness(SoT, Contract, Testing)를 설계해서 적용. LLM Drift를 최소화하고 일관성을 유지.
3. 매칭 알고리즘/회계 모델은 본인이 학습해 직접 AI 결과물의 합리성을 점검.
4. 기획부터 production 배포 준비 완료까지 3주.

[테스트]
1. FE/BE에 FC/IS 패턴 도입. 비즈니스 로직을 순수 함수로 구현해 mock 0개로 테스트.
2. BE Integration test: 로컬 개발 때는 stub/fake 기반, CI에서는 실제 의존성 주입.
3. E2E test: 로컬에서는 FE만 MSW 기반 fake server로 진행, CI에서는 QA 자동화 수준의 테스트.
4. 부하 테스트: 2,000 orders/sec, latency <500ms 확인.

[도메인 모델링]
1. Bounded Context로 매칭 엔진 · 계정 · 시장 분리. BC 간 통신은 도메인 이벤트로 격리.
2. 회계 모델 설계 - 발행·유통량 정합성을 더블 엔트리로 보장, 인플레이션(이중 결제·미스매치) 차단.

---

> 검토 메모 — Q2 (v3에서 close out)
> 해결:
> - 글자수 793/800 (cushion 7자, 한도 도달 임박)
> - "BC 간 통신은 도메인 이벤트로 격리" → 사용자 확인 결과 사실 부합 (PR 도입 단계, domainevent + dispatcher 방식). 약화 불필요.
> - "디자이너·기획자 없이" 표현 → 삭제. "기획·디자인·설계·개발·QA·배포·운영 단독" 7개 활동 나열로 자제 톤.
> - 🎯 [Agentic Engineering] 블록 신설: lane 분리 + Harness(SoT/Contract/Testing) + 본인 검수 + velocity 4단계. JD 우대 line 51-54 정면 매핑.
> - [테스트] 블록 신설: 무브 v6의 FC/IS + 3-tier 테스트 카드를 Q2에도 일관 노출 → 풀스택 본질 재증명.
> - "Binary Prediction Market" 명시 → Polymarket 정확 카테고리.
> - [기술 결정] 블록 (PostgreSQL/trigger/polling) 컷 → 부하 테스트 숫자(2000 orders/sec)를 *면접 surface 트리거*로 의도. 본문에 적으면 단순 확인, 안 적으면 답변이 깊게 들어감. senior 면접 전략.
> - 한국어: "Harness ... 를" → "Harness...를" / "AI결과물" → "AI 결과물" 정정.
>
> 잔여 메모:
> - 자격 요건 매핑은 사용자가 *베팅 마인드*로 인지. 본문 그대로 ACCEPT.

---

## 다음 진행 우선순위

1. ~~무브 v2 글자수 검증 + 컷 결정~~ → v6 ACCEPT (975자)
2. ~~Q2 "BC 간 통신" 줄 정정 결정~~ → v3 ACCEPT (793자). BC 통신은 사실 부합 확인 결과 유지. Agentic Engineering + 테스트 블록 신설.
3. 딥바이오 압축 draft (미들웨어 RabbitMQ 살리기 + JD line 9 대규모 데이터 + 규제 산업 매핑 동시 확보)
4. ~~안자일렌 (CTO) 카드 수집 → draft~~ → v6 ACCEPT (474자 + 양식 특이사항 별도). STT+RabbitMQ 카드 추가로 미들웨어 매핑 강화.
5. ~~스터디파이 카드 수집 → draft~~ → v4 ACCEPT (869자). 풀스택 본질 + 스트리밍 in-house(MediaConvert/S3/CloudFront) + RabbitMQ.
6. ~~Q1 trajectory 작성~~ → v1 ACCEPT (694자). AX 트랙 레코드 + AI 시대 풀스택 감각 + OT 정직 정렬. Trajectory는 implicit. 영어 역량 슬롯은 미포함(분량/필요성 결정 후 보강 가능).
