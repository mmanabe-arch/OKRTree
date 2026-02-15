# BuddyUs 組織図・OKR管理ツール

全社OKRの構造・進捗を視覚的に確認できるツリー型の組織図・OKR管理ツールです。
経営会議でのスクリーン投影による進捗確認、日常的なOKR管理に使用します。

## 機能

- **ツリー構造表示**: 全社→事業部→部署→個人の最大4階層を視覚的に表示
- **ズーム・パン操作**: マウスホイールやドラッグで自由にナビゲーション
- **ホバー詳細パネル**: ノードにカーソルを合わせるとOKR・アクション・メンバー情報を表示
- **メンバー個人パネル**: メンバーアイコンクリックで個人OKR・週次目標を確認
- **ノード編集**: ダブルクリックでOKR・アクション・責任者を直接編集
- **メンバー管理**: メンバーの追加・編集・削除、兼務設定に対応
- **Firebase連携**: 複数端末からのデータ共有・同期（オプション）

## 技術スタック

- **フロントエンド**: Next.js 14 + TypeScript
- **UIライブラリ**: Tailwind CSS（グリーン基調）
- **ツリー描画**: React Flow (@xyflow/react)
- **データ永続化**: Firebase Realtime Database（オプション）
- **フォント**: Noto Sans JP

## ローカル起動手順

### 1. 依存パッケージのインストール

```bash
npm install
```

### 2. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで http://localhost:3000 を開きます。

Firebase未設定の場合、サンプルデータが表示されます。データはブラウザのメモリ上に保持され、リロードするとリセットされます。

## Firebase Realtime Database セットアップ

データを永続化し、複数端末で共有するにはFirebase Realtime Databaseを設定します。

### 1. Firebaseプロジェクトの作成

1. [Firebase コンソール](https://console.firebase.google.com/) にアクセス
2. 「プロジェクトを追加」をクリック
3. プロジェクト名を入力して作成

### 2. Realtime Databaseの有効化

1. Firebaseコンソール左メニュー「構築」→「Realtime Database」を選択
2. 「データベースを作成」をクリック
3. ロケーションを選択（asia-southeast1 推奨）
4. セキュリティルールは「テストモードで開始」を選択

### 3. ウェブアプリの登録

1. Firebaseコンソール「プロジェクトの概要」横の歯車アイコン → 「プロジェクトの設定」
2. 「マイアプリ」セクションで「ウェブ」アイコン（</>）をクリック
3. アプリのニックネームを入力して「アプリを登録」
4. 表示されるFirebase設定情報をメモ

### 4. 環境変数の設定

プロジェクトルートに `.env.local` ファイルを作成し、Firebase設定を記入します：

```bash
cp .env.example .env.local
```

`.env.local` を編集：

```
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_DATABASE_URL=https://your-project-default-rtdb.asia-southeast1.firebasedatabase.app
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123
```

### 5. 開発サーバーを再起動

```bash
npm run dev
```

これでデータがFirebase Realtime Databaseに同期され、複数端末からアクセスした際にデータが共有されます。

## Vercelへのデプロイ

1. GitHubにリポジトリをプッシュ
2. [Vercel](https://vercel.com/) でGitHubリポジトリをインポート
3. 環境変数に上記のFirebase設定値を追加
4. デプロイ実行

## 操作方法

| 操作 | 説明 |
|------|------|
| ノードにホバー | OKR詳細パネルを表示 |
| ノードをダブルクリック | 編集モーダルを開く |
| メンバーアイコンをクリック | 個人情報パネルを表示 |
| 「+ ルートノード追加」ボタン | ルートノードを追加 |
| 「全体表示」ボタン | ツリー全体をフィット表示 |
| 「メンバー管理」ボタン | メンバー管理画面を開く |
| マウスホイール | ズームイン・アウト |
| ドラッグ（キャンバス） | パン操作 |
