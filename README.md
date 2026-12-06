# Dashboard

GitHub、Todoist、Notion などの情報を、自由に配置・設定できるウィジェットで確認・操作する統合ダッシュボード。Desktop と Mobile にそれぞれ独立した配置を持たせ、簡潔な表示と滑らかな編集操作を目指す。配置・編集の操作をダミーデータで検証してから、実サービスへの接続を進める。

## 現在の開発状況

Phase 1A では、Desktop と Mobile の独立した固定ダミー配置を表示する。開発確認用の Desktop／Mobile ボタンで配置を選び、Grid ボタンでグリッド線を切り替えられる。段階ごとの進捗は [ロードマップ](docs/ROADMAP.md) を参照する。

| 領域 | 現在と今後の構成 |
| --- | --- |
| 導入済み | React、TypeScript、Vite、npm、Oxlint、CSS Modules、Vitest。依存関係とスクリプトは [package.json](package.json) を参照する。 |
| 今後の採用方針 | 配置エンジンの拡張、localStorage、Playwright、Motion。詳細は [技術設計 T01](docs/ARCHITECTURE.md#t01) を参照する。 |

## 開発環境のセットアップ

[package-lock.json](package-lock.json) の依存が要求する範囲に合う Node.js と npm を使う。Vite と Oxlint の Node.js 要件は `^20.19.0 || >=22.12.0`。リポジトリのルートで実行する。

```sh
npm ci
npm run dev
```

Vite が表示するローカル URL をブラウザで開く。固定ダミー配置の表示に外部サービスの設定や認証情報は不要。

| コマンド | 用途 |
| --- | --- |
| `npm run dev` | 開発サーバーを起動する。 |
| `npm test` | Vitest の単体テストを実行する。 |
| `npm run typecheck` | TypeScript の型チェックを行う。 |
| `npm run build` | TypeScript の型チェックと本番ビルドを行う。 |
| `npm run lint` | Oxlint で検査する。 |
| `npm run preview` | ビルド済みの成果物をローカルで確認する。先に `npm run build` を実行する。 |

## 主要文書

| 文書 | 参照する内容 |
| --- | --- |
| [製品要件](docs/REQUIREMENTS.md) | 製品の振る舞いと範囲。要件 01〜16。 |
| [技術設計](docs/ARCHITECTURE.md) | データモデル、配置計算、UI・状態・保存の責務、テスト戦略。T01〜T08。 |
| [ロードマップ](docs/ROADMAP.md) | Phase 全体と 1A〜1M の順序、進捗、完了条件。 |
| [Phase 1A](docs/phases/phase-1a.md) | 最初の実装範囲、初期設定、対象外、テスト計画、完了条件。 |
| [AGENTS.md](AGENTS.md)・[CLAUDE.md](CLAUDE.md) | Codex と Claude Code が参照する共通開発ルール。 |
| [DESIGN-HANDOFF.md](DESIGN-HANDOFF.md) | 2026-12-04（JST）時点の引き継ぎと出典。仕様・進捗の更新先は上記の各文書。 |
