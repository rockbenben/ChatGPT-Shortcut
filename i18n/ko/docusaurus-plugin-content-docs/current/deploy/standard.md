---
sidebar_label: 표준 배포
title: AI Short 표준 배포 | 로컬 빌드, Vercel, Cloudflare, Docker
description: AI Short 표준 배포 튜토리얼. 공식 공유 백엔드를 재사용하며 로컬 빌드, Vercel 원클릭 배포, Cloudflare Pages, Docker를 지원해 바로 사용할 수 있습니다.
---

# 표준 배포

공식 공유 백엔드를 재사용하므로 바로 사용할 수 있습니다. 먼저 이 프로젝트를 fork한 뒤 한 가지 방식을 골라 배포하세요.

**환경 요구 사항**: [Node.js 20.19.x / 22.12.0](https://nodejs.org/) 이상, macOS, Windows(WSL 포함), Linux를 지원합니다. 빌드 시 네트워크에 접속할 수 있어야 합니다(커뮤니티 프롬프트 스냅샷을 가져오기 위한 것. 가져오지 못하면 로컬 스냅샷을 사용하며 빌드 성공에는 영향을 주지 않습니다).

![표준 배포 구성: 프로젝트를 fork한 뒤 로컬 빌드, Vercel, Cloudflare Pages, Docker 중 하나로 배포하면 공식 공유 백엔드(로그인, 즐겨찾기, 커뮤니티, 댓글, 기기 간 동기화)를 그대로 사용할 수 있습니다](/img/docs/standard-deploy-topology.svg)

## 로컬 빌드

```shell
# 종속성 설치
yarn

# 로컬 개발
yarn start

# 빌드: 전체 18개 언어를 분할 빌드(한 번에 빌드하면 OOM 발생). 결과물은 build 디렉터리. 한 언어만 필요하면 아래 --locale 참고
yarn build
```

> **일부 언어만 빌드하기**: `yarn build --locale <locale>`를 사용합니다(예: `zh-Hans`, `en`, `ja`……전체 locale 목록은 `scripts/i18nLocales.mjs` 참고).
>
> ⚠ **기본값이 아닌** locale을 **하나만** 지정하면 그 언어가 사이트 루트가 됩니다(결과물이 `build/`에 바로 출력되고 URL에 `/en/` 같은 접두사가 붙지 않습니다). 여러 언어를 한 번에 만들려면 locale을 모두 **같은 하나의** 명령에 나열하고 기본 언어를 맨 앞에 둡니다: `yarn build --locale zh-Hans --locale en`(→ `build/` 중국어 루트 + `build/en/`). 전체 18개 언어는 `yarn build`를 그대로 실행합니다(자동 분할 + sitemap 병합).

빌드가 끝난 `build/`는 어떤 정적 서버에도 배포할 수 있는 결과물입니다. 로컬에서는 `yarn serve`로 미리 볼 수 있습니다.

> 빌드 전 pre 훅은 `scripts/generate.mjs`를 자동 실행합니다: antd 정적 스타일, 5000+ 개의 프롬프트 상세 페이지 셸, 커뮤니티 스냅샷 등을 생성합니다. 첫 빌드가 느린 것은 정상입니다.

## Vercel 배포

아래 버튼으로 Vercel에 원클릭 배포할 수 있습니다:

[![Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Frockbenben%2FChatGPT-Shortcut%2Ftree%2Fmain)

> **주의**: Vercel 무료 플랜에서는 메모리 부족 오류가 날 수 있습니다. 단일 언어 배포로 바꾸면 됩니다 — 프로젝트의 **Settings → Build & Deployment → Build Command**에서 **Override**를 클릭하고 단일 언어 명령으로 바꿉니다(중국어 `yarn build --locale zh-Hans`, 포르투갈어 `yarn build --locale pt`, 다른 언어도 같은 방식).
>
> 앞으로 원클릭으로 업스트림을 따라가려면 새 저장소가 아니라 Fork를 사용하세요. 자세한 내용은 [동기화 업데이트 켜기](./sync-updates)를 참고하세요.

## Cloudflare Pages 배포

먼저 👉 [이 프로젝트를 Fork](https://github.com/rockbenben/ChatGPT-Shortcut/fork)한 뒤 아래 절차대로 배포합니다:

1. [Pages 생성 페이지](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create/pages)를 열고 **Connect to Git**을 선택합니다. Create a Worker 페이지로 넘어갔다면 Pages 입구는 아래쪽 **Get started**입니다
2. 방금 Fork한 저장소를 연결합니다
3. 빌드를 설정합니다:
   - **Build command**: `yarn build --locale zh-Hans`(배포할 언어에 맞게 locale 변경. 포르투갈어는 `yarn build --locale pt`)
   - **Output directory**: `build`
   - **Environment variables**: `YARN_VERSION` = `1.22.22`
4. **배포**를 클릭하고 Cloudflare Pages 빌드가 끝날 때까지 기다립니다

> **`YARN_VERSION`은 생략할 수 없습니다**: Cloudflare의 v3 빌드 시스템은 기본으로 Yarn 4.9.1을 사용하며 v2처럼 `yarn.lock`에서 버전을 추론하지 않습니다. 이 저장소는 Yarn Classic v1 lockfile이므로 버전을 고정하지 않으면 Yarn 4가 넘겨받습니다. Node는 설정하지 않아도 됩니다 — v3 기본값은 22.16.0이며 이 프로젝트가 요구하는 22.12 이상을 충족합니다.

이후 새 코드를 push할 때마다 자동으로 빌드와 배포가 실행됩니다.

## Docker 배포

한 줄 명령으로 배포할 수 있습니다:

```bash
# ghcr.io
docker run -d -p 3000:3000 --name chatgpt-shortcut ghcr.io/rockbenben/chatgpt-shortcut:latest

# docker hub
docker run -d -p 3000:3000 --name chatgpt-shortcut rockben/chatgpt-shortcut:latest
```

또는 `docker-compose`를 사용합니다:

```yml
services:
  chatgpt-shortcut:
    container_name: chatgpt-shortcut
    image: ghcr.io/rockbenben/chatgpt-shortcut:latest
    ports:
      - "3000:3000"
    restart: unless-stopped
```

이미지는 GitHub에서 릴리스할 때 빌드·push되며 amd64와 arm64를 모두 지원합니다. `latest`는 정식 버전에 맞춰 갱신됩니다. 이 저장소 루트에서 직접 빌드할 수도 있습니다:

```bash
docker build -t chatgpt-shortcut .
docker run -d -p 3000:3000 --name chatgpt-shortcut chatgpt-shortcut
```

## 관련 문서

- [구성 및 커스터마이징](./configuration) - 사이트 제목, 프롬프트, 백엔드 수정
- [오프라인 배포 버전](./offline) - 외부 네트워크가 없는 환경을 위한 오프라인 방안
- [동기화 업데이트 켜기](./sync-updates) - fork가 업스트림을 따라가게 하기
