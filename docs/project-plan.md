# idea

## 1. プロジェクト概要

### アプリ概要

SNS風の個人ナレッジ管理アプリ。
メモ・Todo・画像・動画を投稿し、後からタグやキーワードで検索できる。
買い物リスト、学習メモ、保存したスクリーンショットなどを一元管理し、必要なタイミングで再確認できることを目的とする。

---

## 2. MVP

### 対象範囲

#### 投稿

* メモ作成
* 一覧表示
* 編集
* 削除
* 投稿日時表示

#### タグ

* タグ設定
* タグ検索

#### 検索

* キーワード検索
* 本文検索

---

### MVP完成条件

以下がブラウザから利用できること。

* 投稿作成
* 投稿一覧
* 投稿編集
* 投稿削除
* タグ付け
* タグ検索
* キーワード検索

---

## 3. 要件定義

### ユーザー要件

#### アカウント

* ユーザー登録
* ログイン
* ログアウト

#### 投稿

* メモ投稿
* Todo投稿
* 画像投稿
* 動画投稿
* 編集
* 削除

#### タグ

* タグ設定
* タグ検索

#### 検索

* キーワード検索
* 本文検索
* 添付ファイル検索

#### 通知

* 通知時刻設定
* 通知表示

#### 利用環境

* PC
* スマホ

---

### 機能一覧

#### 認証

* 新規登録
* ログイン
* ログアウト

#### 投稿管理

* 作成
* 一覧表示
* 詳細表示
* 編集
* 削除

#### 添付ファイル

* 画像投稿
* 動画投稿

#### 検索

* キーワード検索
* タグ検索
* 添付ファイル検索

#### 検索候補

* 検索文字列候補
* 投稿候補表示

#### 通知

* 指定時刻通知

---

## 4. 画面設計

### 認証

* ログイン画面
* 新規登録画面

### メイン

* タイムライン画面
* 投稿作成画面
* 投稿編集画面
* 投稿詳細画面

### 検索

* 検索画面
* 検索結果画面

### 通知

* 通知設定画面

### マイページ

* ユーザー情報画面

---

### レイアウト

#### PC

* ヘッダー
* サイドバー
* 投稿一覧
* 検索エリア

#### スマホ

* ヘッダー
* 検索バー
* 投稿一覧
* フッターメニュー

---

## 5. データ設計

### users

| 項目            | 型        |
| ------------- | -------- |
| id            | BIGINT   |
| name          | VARCHAR  |
| email         | VARCHAR  |
| password_hash | VARCHAR  |
| created_at    | DATETIME |

---

### posts

| 項目         | 型        |
| ---------- | -------- |
| id         | BIGINT   |
| user_id    | BIGINT   |
| type       | VARCHAR  |
| title      | VARCHAR  |
| content    | TEXT     |
| created_at | DATETIME |
| updated_at | DATETIME |

type

* memo
* todo
* image
* video

---

### tags

| 項目   | 型       |
| ---- | ------- |
| id   | BIGINT  |
| name | VARCHAR |

---

### post_tags

| 項目      | 型      |
| ------- | ------ |
| post_id | BIGINT |
| tag_id  | BIGINT |

---

### files

| 項目        | 型       |
| --------- | ------- |
| id        | BIGINT  |
| post_id   | BIGINT  |
| file_name | VARCHAR |
| file_path | VARCHAR |
| file_type | VARCHAR |

---

### notifications

| 項目        | 型        |
| --------- | -------- |
| id        | BIGINT   |
| post_id   | BIGINT   |
| notify_at | DATETIME |
| status    | VARCHAR  |

---

## 6. API設計

### Auth

POST /register

POST /login

POST /logout

---

### Posts

GET /posts

GET /posts/:id

POST /posts

PUT /posts/:id

DELETE /posts/:id

---

### Tags

GET /tags

POST /tags

---

### Search

GET /search

GET /suggest

---

### Notifications

POST /notifications

GET /notifications

DELETE /notifications/:id

---

## 7. 技術構成

### フロントエンド

* HTML
* CSS
* JavaScript

### バックエンド

* Node.js
* Hono

### データベース

* MariaDB

### Webサーバー

* Caddy

### ファイル保存

uploads/

* images
* videos

---

## 8. 保存戦略

### JWT

ブラウザストレージ利用

### 検索履歴

ローカルストレージ利用

### 添付ファイル

サーバー保存

---

## 9. 将来構想

### Ver2

* 複数画像対応
* 複数動画対応
* ドラッグ＆ドロップ投稿

### Ver3

* PWA化
* スマホ通知
* オフライン利用

### Ver4

検索強化

* オートコンプリート
* 関連候補表示
* あいまい検索

### Ver5

通知強化

* 定期通知
* 買い物リスト通知
* 位置情報通知

### Ver6

SNS機能

* お気に入り
* 公開／非公開設定

