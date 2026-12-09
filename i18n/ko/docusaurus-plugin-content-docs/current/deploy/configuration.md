---
sidebar_label: 구성 및 커스터마이징
title: AI Short 구성 및 커스터마이징 | 제목·프롬프트·커스텀 백엔드
description: AI Short를 커스터마이징하세요 — 사이트 제목과 설명 수정, 홈페이지 프롬프트 추가, 커스텀 백엔드 연동. 빌드 생성물과 API 모듈 구조 설명도 포함합니다.
---

# 구성 및 커스터마이징

AI Short는 오픈소스이므로 사이트 이름, 설명, 프롬프트, 백엔드 등을 자유롭게 수정할 수 있습니다.

## 사이트 제목과 설명

`docusaurus.config.js`를 편집합니다:

- `title` / `tagline`: 전체 사이트 제목과 부제목
- `url` / `baseUrl`: 배포 주소
- `i18n`: 언어와 기본 언어

홈의 SEO 제목, 설명, 슬로건은 `src/data/constants.tsx`(`TITLE`, `DESCRIPTION`, `SLOGAN`, `SITE_NAME` 등)에 있습니다.

## 사용 설명과 소개

`docs/` 디렉터리의 해당 파일을 수정합니다. 다른 언어 번역은 `i18n/<locale>/docusaurus-plugin-content-docs/current/`에 있습니다. 사이드바 구조는 `sidebars.js`입니다.

## 홈페이지 프롬프트

원본 데이터는 `src/data/prompt.json`에 있습니다 — 배열이며, 각 객체는 `zh` / `en` / `ja` 같은 언어 코드를 키로 모든 언어 버전을 담습니다. 새 프롬프트를 추가할 때의 형식은 다음과 같습니다:

```json
{
  "zh": {
    "title": "custom prompt",
    "prompt": "custom prompt",
    "description": "custom description",
    "remark": "custom mark"
  },
  "en": {
    "title": "custom prompt",
    "prompt": "custom prompt",
    "description": "custom description",
    "remark": "custom mark"
  },
  "website": null,
  "tags": ["music"],
  "id": 500,
  "weight": 1
}
```

- `tags` 값은 `src/data/tags.tsx`를 참고하세요. 태그를 추가하려면 18개 언어 번역(`i18n/<locale>/code.json`)도 함께 추가해야 합니다
- `website`는 출처 링크이며 없으면 `null`로 설정합니다
- `weight`는 정렬 가중치입니다. 홈의 기본 순서는 `src/data/constants.tsx`의 `ALL_IDS`에도 영향을 받습니다

편집 후 `python CodeUpdateHandler.py`를 실행합니다. 스크립트는 다음을 수행합니다:

1. 언어별로 분할해 `src/data/prompt_<locale>.json` 생성
2. 프롬프트별, 언어별로 `src/data/cards/<id>_<locale>.json` 생성(관련 추천, meta 제목/설명, FAQ, 게시 시각 포함)
3. `src/data/default/` 아래에 기본 즐겨찾기/기타 카드 집합 생성
4. OpenCC로 간체/번체 변환
5. 각 언어의 홈 래퍼 파일 `i18n/<locale>/docusaurus-plugin-content-pages/index.tsx` 생성(기본 언어는 `src/pages/index.tsx`를 그대로 사용)

![데이터 파이프라인: 원본 데이터 prompt.json을 python CodeUpdateHandler.py가 언어별로 분할해 각 언어의 prompt 파일과 각 id의 카드 JSON을 생성하고 OpenCC로 간번체 변환을 수행합니다](/img/docs/data-pipeline.svg)

`src/data/meta_cards.json`은 각 프롬프트의 SEO 제목/설명 편집 원본, `src/data/meta_faqs.json`은 상세 페이지 FAQ의 편집 원본입니다. 둘 다 `CodeUpdateHandler.py`가 언어별로 해당 카드에 삽입합니다.

> **주의**: `id`는 500 이상으로 설정해 기존 프롬프트나 커뮤니티 콘텐츠의 ID와 충돌하지 않게 하는 것을 권장합니다. `CodeUpdateHandler.py`가 카드 데이터를 생성하고, 상세 페이지 셸은 `scripts/genPromptPages.mjs`가 생성합니다 — 둘 다 pre 훅에서 `scripts/generate.mjs`를 통해 자동 실행되므로 페이지 파일을 직접 만들 필요가 없습니다. 커스텀 프롬프트에는 기본적으로 엄선 meta 설명과 댓글 데이터가 없습니다.

## 빌드 시 생성되는 것

다음 파일은 스크립트가 생성하는 것으로 **직접 편집하지 마세요**(대부분 `.gitignore`에도 포함됩니다):

| 생성물 | 생성 스크립트 |
| --- | --- |
| `src/css/antd.dark.css`(라이트/다크 두 세트의 antd 스타일) | `scripts/genAntdCss.mjs` |
| `src/pages/prompt/<id>.tsx`와 각 언어 셸 | `scripts/genPromptPages.mjs` |
| `src/data/communitySnapshot.json`(커뮤니티 첫 화면 스냅샷) | `scripts/genCommunitySnapshot.mjs` |
| `src/data/community/`(커뮤니티 전체 코퍼스, 배포 브랜치 전용) | `scripts/genCommunityData.mjs` |
| `/community-data/*.json` 동일 출처 분할 파일 | `plugin-community-shards.js`(`postBuild`) |

`scripts/generate.mjs`는 유일한 오케스트레이션 진입점입니다: `prestart` / `predev` / `pretypecheck` / `prebuild` / `predeploy` 모두 그저 `node scripts/generate.mjs [--prod]`를 실행합니다. 스크립트는 현재 브랜치에 없는 생성기를 건너뛰므로 같은 코드가 `speed` / `main` / `offline` 브랜치에서 모두 동작합니다. 개발 시 커뮤니티 스냅샷은 기본적으로 빈 스텁을 기록하고(네트워크 접속 없음), `--prod`일 때만 실제 데이터를 가져옵니다.

## 커스텀 백엔드

프로젝트는 기본으로 공유 백엔드에 연결됩니다(로그인, 즐겨찾기, 커뮤니티, 댓글, 기기 간 동기화 등 기능이 이에 의존합니다). `src/api`에 완전한 인터페이스 계약 참고 예시가 있습니다. 백엔드 서비스 자체는 오픈소스로 공개되지 않았습니다. **백엔드를 포함한 완전 자체 배포**가 필요하면 [배포 형태 선택](../deploy#배포-형태-선택)을 참고하세요.

API 모듈 구조:

```
src/api/
├── index.ts        # 통합 내보내기 진입점
├── config.ts       # API URL 설정
├── client.ts       # Axios 클라이언트(인증 인터셉터 포함)
├── token.ts        # token 읽기/쓰기(axios와 분리해 메인 번들에 axios 유입 방지)
├── auth.ts         # 인증 API(로그인/가입/OAuth/비밀번호 없는 로그인)
├── user.ts         # 사용자 정보
├── prompts.ts      # 프롬프트 CRUD + 검색 + 투표
├── favorites.ts    # 즐겨찾기 증분 업데이트
├── myspace.ts      # 마이 스페이스 데이터(핵심 데이터 소스)
├── comments.ts     # 댓글 시스템
├── homepage.ts     # 홈 카드 데이터(모두 정적 JSON을 읽고 백엔드를 거치지 않음)
└── sessionCache.ts # 로그아웃 시 지워야 할 로컬 흔적(세 가지 로그아웃 경로가 공유)
```

캐시 메커니즘: API 데이터는 `lscache`와 ETag를 조합해 똑똑하게 캐시합니다 — 서버가 304 Not Modified를 반환하면 로컬 캐시를 바로 재사용해 데이터 전송을 줄입니다. 홈의 프롬프트 데이터는 언어별로 정적 JSON으로 패키징되어 백엔드를 거치지 않습니다.

## 테마와 스타일

- Ant Design 테마 token은 `src/theme/antdTokens.mjs`에 있고, `src/theme/Root.tsx`(런타임 `ConfigProvider`)와 `scripts/genAntdCss.mjs`(빌드 시 정적 추출)가 함께 사용합니다
- 사이트 수준 CSS 변수와 라이트/다크 두 세트 색상은 `src/css/custom.css`
- token이나 컴포넌트 사용 방식을 바꾼 뒤에는 `node scripts/genAntdCss.mjs --force`를 실행해 스타일을 강제로 다시 생성하고 `yarn start`로 미리 보세요
