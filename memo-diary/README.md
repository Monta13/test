# メモ・日記アプリ (memo-diary)

React Native + Expo で作った、シンプルなメモ・日記アプリです。
端末内（AsyncStorage）にデータを保存するので、サーバーやログイン不要で使えます。

## 主な機能

- 📝 メモ・日記の作成 / 編集 / 削除
- 🔍 タイトル・本文のキーワード検索
- 💾 端末内に自動保存（アプリを閉じても残る）
- 🕒 更新日時の新しい順に一覧表示

## 必要なもの

- Node.js 18 以上
- スマホで動作確認する場合は [Expo Go](https://expo.dev/go) アプリ（iOS / Android）

## 使い方

```bash
cd memo-diary
npm install      # 初回のみ
npm start        # Expo 開発サーバーを起動
```

起動後に表示される QR コードを Expo Go アプリで読み取ると、実機で動作確認できます。

- iOS シミュレーター: `npm run ios`（macOS が必要）
- Android エミュレーター: `npm run android`
- ブラウザで確認: `npm run web`

## ディレクトリ構成

```
memo-diary/
├── App.js                      # 画面切り替えとデータ管理のエントリポイント
├── src/
│   ├── theme.js                # 配色・余白の定義
│   ├── storage/notes.js        # AsyncStorage によるメモの保存・読込・削除
│   ├── utils/date.js           # 日時の整形
│   ├── components/
│   │   └── NoteListItem.js     # 一覧の1件分のカード
│   └── screens/
│       ├── ListScreen.js       # メモ一覧・検索・新規作成
│       └── EditScreen.js       # メモの作成・編集・削除
```

## データの保存先

メモは AsyncStorage のキー `@memo_diary/notes` に JSON 配列として保存されます。
1件のメモは次の形です。

```json
{
  "id": "1718226565000-ab12cd",
  "title": "タイトル",
  "body": "本文",
  "createdAt": 1718226565000,
  "updatedAt": 1718226565000
}
```
