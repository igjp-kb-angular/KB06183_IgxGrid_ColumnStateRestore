# IgxGrid 列の状態保存と復元

IgxGrid の列位置と列幅を、保存した状態に戻すサンプルです。
`IgxGridStateDirective` (`igxGridState`) に `columns: true` のオプションを渡し、`getState` で取得した状態を `localStorage` に保存して、`setState` で復元します。

詳しい解説は、KB 記事「[IgxGrid 列の状態保存と復元](https://kb.jp.infragistics.com/?p=6183)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): 表示直後に初期状態を `localStorage` に保存する `saveGridState` と、ボタンで復元する `restoreGridState` です。
- [src/app/home/home.html](src/app/home/home.html): 列の移動 (`moving`) と列幅の変更 (`resizable`) を許可し、`igxGridState` を指定した IgxGrid です。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
