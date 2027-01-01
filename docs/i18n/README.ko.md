# Markdown Task Manager

[English](../../README.md) · [简体中文](README.zh.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Português (Brasil)](README.pt-BR.md) · [日本語](README.ja.md) · **한국어** · [Italiano](README.it.md) · [Русский](README.ru.md)

이미 쓰고 있는 체크박스로 동작하는 [Obsidian](https://obsidian.md) 작업 관리자입니다. 보관함의 모든 `- [ ]`를 목록과 캘린더에 모으고, 하루에 할 수 있는 것보다 많이 계획하면 알려 줍니다.

모든 내용은 작업 줄 자체에 저장됩니다. 데이터베이스도, 작업마다 따로 만드는 노트도 없습니다. [Tasks](https://github.com/obsidian-tasks-group/obsidian-tasks)와 Dataview 문법도 그대로 쓸 수 있습니다.

[사용 안내(영어)](../user-guide.md) · [변경 내역(영어)](../../CHANGELOG.md)

![](../images/today.png)

## 하루가 너무 꽉 찼는지 알려 주는 계획

- **하루 작업량**: 작업에 예상 시간(추가할 때 `~30m`)이나 시간대를 지정하세요. 오늘, 예정, 캘린더에 날짜별 계획 시간이 표시되고, 하루 가용 시간을 넘으면 빨간색이 됩니다. 기한이 지난 작업은 오늘에 포함됩니다.
- **미룬 횟수**: 오늘 마감이거나 기한이 지난 작업을 이후 날짜로 옮기면 횟수를 셉니다. 세 번이 되면 **정체됨** 목록에 나타납니다.
- **하루 계획하기**: 기한이 지난 작업, 오늘 작업, 수신함의 날짜 없는 작업을 카드 한 장씩 살펴보고 `1`–`7` 키로 정합니다. 정체된 작업에는 가장 작은 첫 단계를 묻습니다.

![](../images/plan-day.png)

## 기능

- 목록: 홈, 수신함, 오늘, 예정, 정체됨, 프로젝트, 고정된 태그, 태그 트리
- 월·주·일 캘린더, 끌어서 놓기와 키보드 지원
- 세부 정보: 날짜, 시간, 예상 시간, 반복, 태그, 설명, 하위 작업, 댓글
- 어떤 노트든 프로젝트로 만들고 아이콘과 색상 지정
- `task-manager` 코드 블록으로 노트 안에 실시간 목록 표시
- 사용자 지정 상태와 일괄 편집
- 10개 언어, 밝은 테마와 어두운 테마

![](../images/calendar-week.png)

## 설치

Obsidian 1.8.7 이상이 필요합니다.

- **BRAT:** **BRAT: Add a beta plugin for testing**을 실행하고 `187k/obsidian-md-task-manager`를 입력하세요.
- **직접 설치:** [최신 릴리스](https://github.com/187k/obsidian-md-task-manager/releases/latest)에서 `main.js`, `manifest.json`, `styles.css`를 받아 `<보관함>/.obsidian/plugins/md-task-manager/`에 넣고, Obsidian을 다시 불러온 뒤 플러그인을 켜세요.

## 시작하기

1. **작업 관리자 열기** 명령을 실행합니다.
2. 설정에서 수신함 노트와 프로젝트 폴더를 고릅니다.
3. **하루 가용 시간**에 실제로 작업에 쓸 수 있는 시간을 입력합니다.
4. **하루 계획하기**를 실행합니다.

## 개인정보

오프라인으로 동작합니다. 네트워크 요청, 사용 정보 수집, 계정이 없으며 보관함에만 접근합니다. 작업을 미루면 해당 줄의 `[postponed:: n]` 필드가 바뀌며, 설정에서 끌 수 있습니다.

## 라이선스

[MIT](../../LICENSE)
