# Markdown Task Manager

[English](../../README.md) · [简体中文](README.zh.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Português (Brasil)](README.pt-BR.md) · **日本語** · [한국어](README.ko.md) · [Italiano](README.it.md) · [Русский](README.ru.md)

すでにあるチェックボックスをそのまま使う [Obsidian](https://obsidian.md) のタスクマネージャーです。保管庫内のすべての `- [ ]` をリストとカレンダーに集め、1 日に収まらない量を計画したときに知らせます。

内容はすべてタスクの行に保存されます。データベースも、タスクごとのノートもありません。[Tasks](https://github.com/obsidian-tasks-group/obsidian-tasks) と Dataview の記法もそのまま使えます。

[ユーザーガイド（英語）](../user-guide.md) · [変更履歴（英語）](../../CHANGELOG.md)

![](../images/today.png)

## 詰め込みすぎに気づける計画

- **1 日の作業量**：タスクに見積もり（追加時に `~30m`）か時間帯を付けます。「今日」「今後の予定」とカレンダーに 1 日ごとの予定時間が表示され、1 日の容量を超えると赤くなります。期限切れのタスクは今日の分に数えます。
- **延期の回数**：今日が期限、または期限切れのタスクを後の日に移すと回数を数えます。3 回で**停滞中**リストに表示されます。
- **今日の計画を立てる**：期限切れ、今日、受信箱の日付なしタスクを 1 枚ずつカードで確認し、`1`–`7` キーで決めます。停滞中のタスクには、いちばん小さな最初の一歩を尋ねます。

![](../images/plan-day.png)

## 機能

- リスト：ホーム、受信箱、今日、今後の予定、停滞中、プロジェクト、ピン留めタグ、タグツリー
- 月・週・日のカレンダー（ドラッグ＆ドロップとキーボード操作）
- 詳細パネル：日付、時刻、見積もり、繰り返し、タグ、説明、サブタスク、コメント
- どのノートもプロジェクトにでき、アイコンと色を設定可能
- `task-manager` コードブロックでノート内に最新のリストを表示
- 独自の状態と一括編集
- 10 言語、ライト・ダークテーマ対応

![](../images/calendar-week.png)

## インストール

Obsidian 1.8.7 以降が必要です。

- **BRAT：** **BRAT: Add a beta plugin for testing** を実行し、`187k/obsidian-md-task-manager` を入力します。
- **手動：** [最新リリース](https://github.com/187k/obsidian-md-task-manager/releases/latest)から `main.js`、`manifest.json`、`styles.css` を `<保管庫>/.obsidian/plugins/md-task-manager/` に置き、Obsidian を再読み込みしてプラグインを有効にします。

## はじめかた

1. コマンド**タスクマネージャーを開く**を実行します。
2. 設定で受信箱ノートとプロジェクトフォルダーを選びます。
3. **1 日の容量**に、実際にタスクへ使える時間を設定します。
4. **今日の計画を立てる**を実行します。

## プライバシー

オフラインで動作します。通信、利用状況の収集、アカウントは一切なく、アクセスするのは保管庫だけです。タスクを延期すると、その行の `[postponed:: n]` フィールドが更新されます。設定でオフにできます。

## ライセンス

[MIT](../../LICENSE)
