---
sidebar_label: 브라우저 확장 프로그램 설치
title: AI Short 확장 프로그램 | ChatGPT/Gemini/Claude 사이드바 · Chrome/Edge/Firefox 설치
description: 브라우저 사이드바에서 AiShort 프롬프트를 바로 불러와 ChatGPT, Gemini, Claude 대화 페이지와 나란히 사용하세요. 탭을 전환해 복사·붙여넣기할 필요가 없습니다. Chrome, Edge, Firefox에 원클릭으로 설치할 수 있습니다.
---

# 브라우저 확장 프로그램 설치

AI Short(ChatGPT Shortcut) 확장 프로그램은 5000+ 개의 프롬프트를 확장 프로그램에 함께 담아 **사이드바, 팝업, 독립 창** 세 가지 형태로 ChatGPT, Gemini, Claude, DeepSeek 등 대화 페이지 옆에 띄웁니다. 이제 aishort.top으로 돌아가 복사해 붙여넣을 필요가 없습니다. Chrome, Edge, Firefox를 지원하며 `Alt + Shift + S`로 빠르게 호출할 수 있습니다.

## 설치 방법

### 1. 앱 스토어(권장, 원클릭 설치)

- **Chrome**: [Chrome Web Store](https://chromewebstore.google.com/detail/ai-short-ai-prompt-shortc/blcgeoojgdpodnmnhfpohphdhfncblnj)
- **Edge**: [Microsoft Edge Addons](https://microsoftedge.microsoft.com/addons/detail/ai-short-ai-prompt-shor/hnggpalhfjmdhhmgfjpmhlfilnbmjoin)
- **Firefox**: [Firefox Browser ADD-ONS](https://addons.mozilla.org/firefox/addon/aishort/) (v4.4.0부터 Chrome 버전과 동일합니다. 차이는 [Firefox 확장 프로그램 설정](./firefox-extension-setting) 참고)

### 2. 스토어가 열리지 않나요? 로컬 설치 패키지

아래 채널에서 내려받은 뒤 해당 가이드에 따라 설치하세요:

- **GitHub**: [GitHub Release](https://github.com/rockbenben/ChatGPT-Shortcut/releases/latest)
- **중국 내 미러**: [Alist 클라우드](https://alist.newzone.top:9003/apps/ChatGPT%20Shortcut%20Extension); [란쩌우윈(비밀번호: 1qow)](https://wwva.lanzouq.com/b01lsc9vi)

> 📖 설치 가이드: [CRX 파일](./manual-chrome-extension) · [ZIP 파일](./manual-chrome-extension-zip)

## 설치 후

`Alt + Shift + S`를 눌러 호출하거나 도구 모음 아이콘을 클릭합니다. 자세한 사용법은 [사용 가이드](./usage)를 참고하세요.

## 개인정보 안내

- 확장 프로그램에 프롬프트 라이브러리가 내장되어 있어 탐색, 검색, 복사에 계정이 필요 없으며, 방문하는 사이트에 콘텐츠를 주입하지 않습니다
- 언어, 테마, 표시 모드 등의 환경 설정은 브라우저 확장 프로그램 로컬 저장소에 보관됩니다
- 로그인, 커뮤니티, 즐겨찾기 동기화처럼 계정이 필요한 기능만 AiShort API를 호출합니다. 방문하는 웹 페이지의 내용을 읽거나 수정하지 않습니다(각 앱 스토어의 권한 설명 기준)
- 데이터 처리에 대한 자세한 내용은 [개인 정보 보호 정책](../privacy-policy)을 참고하세요

## Tampermonkey 스크립트

확장 프로그램 형식 외에도 [**ChatGPT Shortcut Anywhere Tampermonkey 스크립트**](https://greasyfork.org/scripts/482907-chatgpt-shortcut-anywhere)를 제공합니다.
Tampermonkey는 사용자가 사용자 지정 스크립트를 실행해 웹 페이지 기능을 확장할 수 있는 브라우저 확장 프로그램입니다.

이 스크립트를 사용하면 어떤 웹사이트에서든 AiShort 사이드바를 불러올 수 있습니다. 다만 ChatGPT 공식 페이지는 스크립트 주입이 제한되어 있어, 그 페이지에서는 스크립트가 사이드바가 아니라 **팝업** 형태로 실행됩니다.

AiShort 사이드바를 활성화하면 지원되는 웹 페이지 오른쪽 아래에 녹색 아이콘 스위치가 나타납니다. 이 아이콘을 클릭하면 사이드바를 켜거나 끌 수 있습니다. 현재 ChatGPT, Gemini, Claude, Doubao 등을 기본으로 지원합니다.

![](/img/docs/extension-sidebar.webp)
