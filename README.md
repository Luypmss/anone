# anone — official website

Japanese Electro Pop Unit **anone（あのね）** の公式サイト。素の HTML / CSS / JS のみで、ビルド不要です。

## 構成

```
index.html            HOME（オープニング・SONGS・MOVIES・WORKS）
songs/index.html      SONGS（作品一覧・オリジナルBGM）
works/index.html      WORKS（制作のご案内・実績・連絡先）
about/index.html      ABOUT（プロフィール・年表・SNS）
contents/index.html   旧URL。トップの MOVIES へ移動する
css/site.css          共通スタイル（色は :root。オレンジ #FF4B00、グリーン #C8FF7D、背景 #F5F5F5）
js/site.js            共通データと部品。作品・BGM・制作実績の追加はここ
assets/img/           ロゴ、写真、ジャケット、OGP画像
a/ b/ c/              以前のデザイン案（検索には出ない）。assets/css/style.css と assets/js/main.js はこの案が使用
```

## よくある更新

- 作品を足す：`js/site.js` の `songs` の先頭に1行追加し、ジャケット（正方形・800px程度）を `assets/img/jackets/` に置く
- 動画を足す：`index.html` の `videos` に1行追加する
- オープニングの動き：`index.html` の `data-fv` を `a`（スクロールで変形）か `b`（自動で変形）にする

## ローカル確認

```sh
python3 -m http.server 8000
```

## 公開

GitHub Pages（`main` / `/(root)`）。独自ドメインは `CNAME` の `anone.website`。
