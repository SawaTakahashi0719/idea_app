# 開発ログ

## 2026/06/16
### 実施内容
* ideaアプリ開発環境構築（Node.js / Hono / mysql2 / nodemon）
* MariaDB接続設定（`db/connection.js`）
* postsテーブル作成
* `GET /posts`、`POST /posts` 実装

---
### 動作確認
* MariaDB接続確認（`SELECT 1`成功）
* Honoサーバー起動確認（`/`で`Hello Idea`表示）
* `GET /posts`：登録済みデータをJSONで取得できることを確認
* `POST /posts`：データ追加後、MariaDB側でレコード増加を確認

---
### 発生した問題
## ES Modules設定エラー
`Cannot use import statement outside a module`
→ `package.json`の`type`設定が重複していたため。`"type": "module"`に統一して解決。

## MariaDB権限エラー
`Access denied for user 'sawa'@'localhost' to database 'idea'`
→ `idea`データベース未作成・権限未設定が原因。DB作成とGRANTで解決。

---
### 学習内容
* Node.jsはサーバー処理を実行する環境
* HonoはHTTPリクエストを処理するフレームワーク
* mysql2はNode.jsからMariaDBへ接続するためのライブラリ
* `c.json()`はJavaScriptデータをJSON形式でレスポンスする処理
* GETはデータ取得（SELECT）
* POSTはデータ作成（INSERT）
* HTTPリクエストとSQL操作の関係を理解

---
### 現在の状態
完成済み
* サーバー起動
* DB接続
* postsテーブル
* GET/POST API
未実装
* `PUT /posts/:id`
* `DELETE /posts/:id`
* フロント画面、API連携

---
### 次回予定
* `PUT /posts/:id`、`DELETE /posts/:id` 実装
* フロント（HTML/CSS/JS）との連携開始
