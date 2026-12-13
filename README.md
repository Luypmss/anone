# anone — official website

Japanese Electro Pop Unit **anone（あのね）** の公式サイト。素の HTML / CSS / JS のみで、ビルド不要です。

## 構成

```
index.html            HOME
songs/index.html      SONGS（ディスコグラフィー・オリジナルBGM）
contents/index.html   CONTENTS（てぶくろちゃん・カンパイ！Radio）
works/index.html      WORKS（楽曲制作・作詞・歌唱のご依頼）
assets/css/style.css  スタイル（色は :root の変数で管理）
assets/js/main.js     メニュー・スクロール演出・メールアドレス表示
assets/img/           ロゴ（ink / blue / white × wordmark / symbol / stack / horizontal）、アー写、OGP画像
```

URL は旧サイトと同じ `/songs/` `/contents/` を引き継いでいます。

## 画像の追加

以下のファイルを置くと、色つきのプレースホルダーが自動で画像に置き換わります（無い間はタイトル入りの色面で表示）。

| パス | 内容 |
| --- | --- |
| `assets/img/jackets/hyokkori-christmas.jpg` | ひょっこりクリスマス |
| `assets/img/jackets/kotatsu-de-aisu.jpg` | こたつであいす / SQUID |
| `assets/img/jackets/natsu-ni-maniawanai.jpg` | 夏に間に合わない |
| `assets/img/jackets/paris-tokyo-single-club-3.jpg` | Paris-Tokyo Single Club Vol.3 |
| `assets/img/jackets/food-beat.jpg` | food beat |
| `assets/img/jackets/prism-cider.jpg` | プリズムサイダー |
| `assets/img/tebukuro.png` | てぶくろちゃん キービジュアル（16:10 推奨） |
| `assets/img/kanpai.png` | カンパイ！Radio キービジュアル（16:10 推奨） |

ジャケットは正方形・800px 程度が目安です。

## 公開（GitHub Pages）

Settings → Pages → Source を `Deploy from a branch`、Branch を `main` / `/(root)` に設定。
独自ドメイン `anone.website` を使う場合は Pages の Custom domain に入力し、DNS を GitHub Pages に向けてください。

## ローカル確認

```sh
python3 -m http.server 8000
# → http://localhost:8000
```
