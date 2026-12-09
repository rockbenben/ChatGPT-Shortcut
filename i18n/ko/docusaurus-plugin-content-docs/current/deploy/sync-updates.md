---
sidebar_label: 동기화 업데이트 켜기
title: AI Short 동기화 업데이트 | fork가 업스트림을 자동으로 따라가기
description: AI Short fork를 업스트림 업데이트에 따라가게 만드세요. Vercel 배포에서 업데이트가 반영되지 않는 문제를 해결하고, GitHub Sync fork 또는 수동 병합으로 동기화합니다.
---

# 동기화 업데이트 켜기

Vercel 원클릭 배포에서는 Vercel이 기본적으로 fork가 아니라 **새 저장소를 만들기** 때문에 업스트림 업데이트를 인식하지 못하고 프로젝트가 옛 버전에 머뭅니다. 해결 방법은 먼저 Fork한 뒤 그 fork를 Vercel로 가져오는 것입니다:

1. GitHub 프로젝트 페이지 오른쪽 위의 **Fork** 버튼을 클릭합니다
2. [Vercel 새 프로젝트 페이지](https://vercel.com/new)를 열고 Import Git Repository에서 방금 fork한 저장소를 선택해 배포합니다
3. 이후 업스트림을 동기화할 때마다 Vercel이 자동으로 다시 빌드합니다

## 업스트림 코드 동기화

### 방법 1: GitHub 페이지에서 동기화(권장)

1. fork한 저장소 페이지를 엽니다
2. 브랜치 위의 **Sync fork**를 클릭합니다
3. **Update branch**를 클릭합니다

동기화하면 Vercel이 자동으로 배포를 한 번 실행합니다. GitHub 네이티브 기능이므로 Actions 같은 추가 설정이 필요 없습니다.

### 방법 2: 로컬에서 수동 병합

```bash
# 업스트림 저장소 추가(최초 1회)
git remote add upstream https://github.com/rockbenben/ChatGPT-Shortcut.git

# 업스트림 업데이트 가져오기
git fetch upstream

# 내 브랜치로 병합(배포 브랜치에 따라 main 또는 speedup/data-retrieval 선택)
git checkout main
git merge upstream/main

# fork로 push
git push origin main
```

[GitHub의 fork 동기화 문서](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork)도 참고하세요.

## 주의 사항

- **브랜치 선택**: `main`은 오픈소스 베이스라인(광고/통계 없음), `speedup/data-retrieval`은 온라인 배포 브랜치, 오프라인 버전은 `offline`입니다. 배포 방식에 맞는 브랜치를 동기화하세요.
- **커스터마이징은 한곳에 모으기**: 사이트 제목, 프롬프트, 설정을 변경한 뒤 업스트림을 동기화하면 충돌이 날 수 있습니다. 사용자 지정 변경은 별도 커밋으로 모아 두고, 충돌 시 내 변경을 유지하면 됩니다.
- **`gh-pages`는 동기화하지 마세요**: 배포 결과물 브랜치이며 Actions가 자동으로 갱신합니다.
- 프로젝트에 Star / Watch를 눌러 두면 새 기능 알림을 빠르게 받을 수 있습니다.
